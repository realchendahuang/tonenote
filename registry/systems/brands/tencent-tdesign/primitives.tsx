import {
  AlertCircle,
  Bell,
  Check,
  CheckCircle2,
  Info,
  Layers,
  LayoutDashboard,
  Play,
  Rocket,
  RotateCcw,
  Ruler,
  Settings,
  Sliders,
  Smartphone,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room HarborGrid Cloud interlocking square-grid SVG mark (zero Tencent/TDesign trademarks).
 */
export function HarborGridMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="var(--tds-brand)" />
      <rect x="7" y="7" width="8" height="8" rx="1.5" fill="var(--tds-ink-on-brand)" />
      <rect
        x="17"
        y="7"
        width="8"
        height="8"
        rx="1.5"
        stroke="var(--tds-ink-on-brand)"
        strokeWidth="2"
      />
      <rect
        x="7"
        y="17"
        width="8"
        height="8"
        rx="1.5"
        stroke="var(--tds-ink-on-brand)"
        strokeWidth="2"
      />
      <rect x="17" y="17" width="8" height="8" rx="1.5" fill="var(--tds-ink-on-brand)" />
    </svg>
  );
}

export function TdsSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`tds-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function TdsSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--tds-radius-sm)" }}
      className={`tds-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type TdsButtonVariant = "base" | "outline" | "dashed" | "text" | "danger";
export type TdsButtonSize = "sm" | "md" | "lg";

export function TdsButton({
  variant = "base",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: TdsButtonVariant;
  size?: TdsButtonSize;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<TdsButtonSize, string> = {
    sm: "h-7 px-2.5 text-xs gap-1.5",
    md: "h-8 px-4 text-xs gap-1.5 sm:text-sm",
    lg: "h-10 px-5 text-sm gap-2",
  };

  const styleMap: Record<TdsButtonVariant, React.CSSProperties> = {
    base: {
      backgroundColor: "var(--tds-brand)",
      color: "var(--tds-ink-on-brand)",
      borderColor: "var(--tds-brand)",
    },
    outline: {
      backgroundColor: "var(--tds-bg-container)",
      color: "var(--tds-brand-ink)",
      borderColor: "var(--tds-brand-border)",
    },
    dashed: {
      backgroundColor: "transparent",
      color: "var(--tds-ink)",
      borderColor: "var(--tds-border)",
      borderStyle: "dashed",
    },
    text: {
      backgroundColor: "transparent",
      color: "var(--tds-brand-ink)",
      borderColor: "transparent",
    },
    danger: {
      backgroundColor: "var(--tds-error)",
      color: "var(--tds-ink-on-error)",
      borderColor: "var(--tds-error)",
    },
  };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...styleMap[variant],
        borderRadius: "var(--tds-radius-sm)",
        fontFamily: "var(--tds-font-sans)",
      }}
      className={`tds-ctrl tds-focus inline-flex items-center justify-center border font-medium whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:opacity-90 active:opacity-80"} ${className}`}
      {...rest}
    >
      {loading ? <TdsSpinner size={12} /> : null}
      {children}
    </button>
  );
}

export type TdsTone = "neutral" | "brand" | "success" | "warning" | "error";

export function TdsTag({
  tone = "neutral",
  children,
}: {
  tone?: TdsTone;
  children: React.ReactNode;
}) {
  const toneMap: Record<TdsTone, { bg: string; ink: string; border: string }> = {
    neutral: {
      bg: "var(--tds-bg-component)",
      ink: "var(--tds-ink-secondary)",
      border: "var(--tds-stroke)",
    },
    brand: {
      bg: "var(--tds-brand-soft)",
      ink: "var(--tds-brand-ink-soft)",
      border: "var(--tds-brand-border)",
    },
    success: {
      bg: "var(--tds-success-soft)",
      ink: "var(--tds-success-ink)",
      border: "var(--tds-success-border)",
    },
    warning: {
      bg: "var(--tds-warning-soft)",
      ink: "var(--tds-warning-ink)",
      border: "var(--tds-warning-border)",
    },
    error: {
      bg: "var(--tds-error-soft)",
      ink: "var(--tds-error-ink)",
      border: "var(--tds-error-border)",
    },
  };
  const t = toneMap[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.ink,
        borderColor: t.border,
        borderRadius: "var(--tds-radius-sm)",
      }}
      className="inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap"
    >
      {children}
    </span>
  );
}

export function TdsCard({
  mobile = false,
  className = "",
  children,
}: {
  mobile?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--tds-bg-container)",
        borderColor: "var(--tds-stroke)",
        borderRadius: mobile ? "var(--tds-radius-lg)" : "var(--tds-radius-md)",
        boxShadow: "var(--tds-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function TdsInput({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}) {
  const errId = `${id}-err`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-[var(--tds-ink)] sm:text-sm">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: disabled ? "var(--tds-bg-component)" : "var(--tds-bg-container)",
          color: "var(--tds-ink)",
          borderColor: error ? "var(--tds-error)" : "var(--tds-border)",
          borderRadius: "var(--tds-radius-sm)",
        }}
        className={`tds-ctrl tds-focus w-full border px-3 py-1.5 text-sm placeholder:text-[var(--tds-ink-muted)] ${
          error ? "tds-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-65" : ""}`}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--tds-error-ink)" }}
          className="flex items-center gap-1 text-xs font-medium"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--tds-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function TdsSwitch({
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
    <div className="flex items-start justify-between gap-3 py-2">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--tds-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-[var(--tds-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--tds-brand)" : "var(--tds-bg-component)",
          borderRadius: "var(--tds-radius-pill)",
        }}
        className={`tds-ctrl tds-focus relative inline-flex h-5 w-9 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--tds-ink-on-brand)" : "var(--tds-bg-container)",
            borderRadius: "var(--tds-radius-pill)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="tds-ctrl flex h-4 w-4 items-center justify-center shadow-xs"
        >
          {checked ? (
            <Check size={10} strokeWidth={3} style={{ color: "var(--tds-brand)" }} />
          ) : null}
        </span>
      </button>
    </div>
  );
}

export function TdsBanner({
  tone = "brand",
  title,
  message,
}: {
  tone?: "brand" | "success" | "warning" | "error";
  title: string;
  message: string;
}) {
  const styles = {
    brand: {
      bg: "var(--tds-brand-soft)",
      border: "var(--tds-brand-border)",
      ink: "var(--tds-brand-ink-soft)",
      Icon: Info,
    },
    success: {
      bg: "var(--tds-success-soft)",
      border: "var(--tds-success-border)",
      ink: "var(--tds-success-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--tds-warning-soft)",
      border: "var(--tds-warning-border)",
      ink: "var(--tds-warning-ink)",
      Icon: AlertCircle,
    },
    error: {
      bg: "var(--tds-error-soft)",
      border: "var(--tds-error-border)",
      ink: "var(--tds-error-ink)",
      Icon: AlertCircle,
    },
  }[tone];
  const Icon = styles.Icon;
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      style={{
        backgroundColor: styles.bg,
        borderColor: styles.border,
        borderRadius: "var(--tds-radius-md)",
      }}
      className="tds-panel-in flex items-start gap-2.5 border px-4 py-3 text-xs"
    >
      <Icon size={15} style={{ color: styles.ink }} className="mt-0.5 shrink-0" />
      <div className="min-w-0">
        <div style={{ color: styles.ink }} className="font-semibold">
          {title}
        </div>
        <div className="mt-0.5 text-[var(--tds-ink-secondary)]">{message}</div>
      </div>
    </div>
  );
}

export type TdsNavId = "dashboard" | "releases" | "sync" | "settings";

/**
 * Signature TDesign Starter 56px HeadMenu Navigation Bar.
 */
export function TdsHeadMenu({
  locale = "zh",
  active = "dashboard",
  rightSlot,
}: {
  locale?: "zh" | "en";
  active?: TdsNavId;
  rightSlot?: React.ReactNode;
}) {
  const isZh = locale === "zh";
  const [selected, setSelected] = React.useState<TdsNavId>(active);
  const [bellRead, setBellRead] = React.useState(false);

  const navItems: Array<{
    id: TdsNavId;
    label: string;
    icon: React.ComponentType<{ size?: number }>;
  }> = [
    { id: "dashboard", label: isZh ? "运营大盘" : "Dashboard", icon: LayoutDashboard },
    { id: "releases", label: isZh ? "多端发版" : "Releases", icon: Rocket },
    { id: "sync", label: isZh ? "双端协同" : "Field Sync", icon: Smartphone },
    { id: "settings", label: isZh ? "认证策略" : "Settings", icon: Settings },
  ];

  return (
    <header
      style={{
        backgroundColor: "var(--tds-bg-container)",
        borderColor: "var(--tds-stroke)",
      }}
      className="border-b px-4 sm:px-6"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 py-2.5">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2.5">
            <HarborGridMark className="h-7 w-7" />
            <span className="text-sm font-bold text-[var(--tds-ink)]">
              {isZh ? "港湾云枢" : "HarborGrid Cloud"}
            </span>
          </div>

          <nav className="hidden items-center gap-1 md:flex" aria-label="TDesign HeadMenu">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isAct = selected === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item.id)}
                  style={{
                    backgroundColor: isAct ? "var(--tds-brand-soft)" : "transparent",
                    color: isAct ? "var(--tds-brand-ink-soft)" : "var(--tds-ink-secondary)",
                    borderRadius: "var(--tds-radius-sm)",
                  }}
                  className="tds-ctrl tds-focus inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium hover:bg-[var(--tds-bg-secondary)]"
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {rightSlot}
          <button
            type="button"
            onClick={() => setBellRead(true)}
            aria-label={isZh ? "消息通知" : "Notifications"}
            style={{
              backgroundColor: "var(--tds-bg-secondary)",
              color: "var(--tds-ink-secondary)",
              borderRadius: "var(--tds-radius-sm)",
            }}
            className="tds-ctrl tds-focus relative inline-flex h-8 w-8 cursor-pointer items-center justify-center"
          >
            <Bell size={14} />
            {!bellRead ? (
              <span
                style={{ backgroundColor: "var(--tds-error)" }}
                className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full"
              />
            ) : null}
          </button>
          <span
            style={{
              backgroundColor: "var(--tds-brand)",
              color: "var(--tds-ink-on-brand)",
            }}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold"
          >
            WJ
          </span>
        </div>
      </div>
    </header>
  );
}

export default function TdsPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [loading, setLoading] = React.useState(false);
  const [feedback, setFeedback] = React.useState<string | null>(null);
  const [appId, setAppId] = React.useState("mp-harbor-01");
  const [showError, setShowError] = React.useState(true);
  const [syncMini, setSyncMini] = React.useState(true);
  const [motionActive, setMotionActive] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);

  const triggerSync = () => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setFeedback(
        isZh ? "已同步至 Web、H5 与小程序三端配置" : "Synced config across Web, H5 & Mini-Program"
      );
    }, 680);
  };

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 40);
  };

  const spacingSteps = [
    { token: "--tds-space-1", px: "4px", role: isZh ? "图标微距" : "Micro icon gap" },
    { token: "--tds-space-2", px: "8px", role: isZh ? "基础单元" : "Base 8px step" },
    { token: "--tds-space-3", px: "16px", role: isZh ? "卡片内距" : "Card gutter" },
    { token: "--tds-space-4", px: "24px", role: isZh ? "区块呼吸" : "Section margin" },
    { token: "--tds-space-5", px: "32px", role: isZh ? "大区留白" : "Hero rhythm" },
  ];

  const radii = [
    { token: "--tds-radius-sm", px: "3px", role: isZh ? "按钮 / 输入 / 标签" : "Buttons & inputs" },
    { token: "--tds-radius-md", px: "6px", role: isZh ? "桌面卡片 / 提示" : "Desktop cards" },
    { token: "--tds-radius-lg", px: "9px", role: isZh ? "小程序触控卡片" : "Mini-Program cards" },
    { token: "--tds-radius-xl", px: "12px", role: isZh ? "抽屉与展示面板" : "Sheets & panels" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--tds-bg-page)",
        color: "var(--tds-ink)",
        fontFamily: "var(--tds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <TdsHeadMenu
        locale={locale}
        active="dashboard"
        rightSlot={<TdsTag tone="brand">#0052D9</TdsTag>}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {feedback ? (
          <TdsBanner tone="success" title={isZh ? "同步成功" : "Synced"} message={feedback} />
        ) : null}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 1. Button Matrix & Status Tags */}
          <TdsCard className="space-y-4 p-6 lg:col-span-6">
            <h1 className="inline-flex items-center gap-2 text-sm font-semibold">
              <Layers size={15} style={{ color: "var(--tds-brand-ink)" }} />
              <span>{isZh ? "1. 跨端按钮家族与语义标签" : "1. Cross-Platform Buttons & Tags"}</span>
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <TdsButton variant="base" loading={loading} onClick={triggerSync}>
                {loading
                  ? isZh
                    ? "同步多端中…"
                    : "Syncing…"
                  : isZh
                    ? "主按钮 Base"
                    : "Primary Base"}
              </TdsButton>
              <TdsButton
                variant="outline"
                onClick={() => setFeedback(isZh ? "已触发线框按钮" : "Outline triggered")}
              >
                {isZh ? "线框 Outline" : "Outline"}
              </TdsButton>
              <TdsButton
                variant="dashed"
                onClick={() => setFeedback(isZh ? "已新增发布槽位" : "Added rollout slot")}
              >
                {isZh ? "虚线 Dashed" : "Dashed"}
              </TdsButton>
              <TdsButton variant="text" onClick={() => setFeedback(null)}>
                {isZh ? "清空提示" : "Clear"}
              </TdsButton>
              <TdsButton
                variant="danger"
                onClick={() => setFeedback(isZh ? "已触发回滚安全锁" : "Rollback lock armed")}
              >
                {isZh ? "危险 Danger" : "Danger"}
              </TdsButton>
              <TdsButton variant="base" disabled>
                {isZh ? "禁用 Disabled" : "Disabled"}
              </TdsButton>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[var(--tds-stroke)] pt-4">
              <TdsTag tone="neutral">{isZh ? "默认灰" : "Neutral"}</TdsTag>
              <TdsTag tone="brand">{isZh ? "小程序就绪" : "Mini Ready"}</TdsTag>
              <TdsTag tone="success">{isZh ? "全量健康" : "Healthy"}</TdsTag>
              <TdsTag tone="warning">{isZh ? "灰度放量" : "Canary 20%"}</TdsTag>
              <TdsTag tone="error">{isZh ? "回滚拦截" : "Blocked"}</TdsTag>
            </div>
          </TdsCard>

          {/* 2. 8px Spacing Ruler & 3/6/9/12px Radii */}
          <TdsCard className="space-y-4 p-6 lg:col-span-6">
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold">
              <Ruler size={15} style={{ color: "var(--tds-brand-ink)" }} />
              <span>
                {isZh
                  ? "2. 8px 空间模数与 3/6/9px 圆角标尺"
                  : "2. 8px Spacing Scale & 3/6/9px Radii"}
              </span>
            </h2>

            <div className="space-y-2">
              {spacingSteps.map((s) => (
                <div key={s.token} className="flex items-center gap-3 text-xs">
                  <span
                    style={{ fontFamily: "var(--tds-font-mono)" }}
                    className="tds-tabular w-10 shrink-0 font-semibold text-[var(--tds-brand-ink)]"
                  >
                    {s.px}
                  </span>
                  <div
                    style={{
                      width: `calc(var(${s.token}) * 4)`,
                      maxWidth: "132px",
                      backgroundColor: "var(--tds-brand)",
                      borderRadius: "var(--tds-radius-sm)",
                    }}
                    className="h-3 shrink-0"
                  />
                  <span className="truncate text-[var(--tds-ink-secondary)]">{s.role}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-[var(--tds-stroke)] pt-4">
              {radii.map((r) => (
                <div
                  key={r.token}
                  style={{
                    backgroundColor: "var(--tds-bg-secondary)",
                    borderColor: "var(--tds-stroke)",
                    borderRadius: `var(${r.token})`,
                  }}
                  className="border p-3"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="tds-tabular text-sm font-bold">{r.px}</span>
                    <span
                      style={{ fontFamily: "var(--tds-font-mono)" }}
                      className="text-[10px] text-[var(--tds-ink-muted)]"
                    >
                      {r.token.replace("--tds-radius-", "r-")}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--tds-ink-secondary)]">{r.role}</div>
                </div>
              ))}
            </div>
          </TdsCard>
        </div>

        {/* 3. Form Validation, Skeletons & Motion */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <TdsCard className="space-y-4 p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 text-sm font-semibold">
                <Sliders size={15} style={{ color: "var(--tds-brand-ink)" }} />
                <span>{isZh ? "3. 表单状态校验与加载骨架" : "3. Form Validation & Skeletons"}</span>
              </h2>
              <TdsButton variant="outline" size="sm" onClick={() => setShowError((v) => !v)}>
                {showError
                  ? isZh
                    ? "切换有效态"
                    : "Clear Error"
                  : isZh
                    ? "模拟报错态"
                    : "Trigger Error"}
              </TdsButton>
            </div>

            <TdsInput
              id="tds-lab-appid"
              label={isZh ? "小程序跨端应用 ID" : "Mini-Program Application ID"}
              hint={
                isZh
                  ? "格式：mp- 开头加 8 位小写字母或数字"
                  : "Format: mp- followed by 8 lowercase alphanumerics"
              }
              value={appId}
              onChange={setAppId}
              error={
                showError
                  ? isZh
                    ? "该应用 ID 尚未绑定生产环境证书，请补充校验后缀。"
                    : "Application ID is missing a production certificate binding."
                  : undefined
              }
            />

            <TdsSwitch
              checked={syncMini}
              onChange={setSyncMini}
              label={isZh ? "发版后自动推送小程序审核包" : "Auto-upload Mini-Program review bundle"}
              description={
                isZh
                  ? "CI 构建通过后自动提交体验版并通知测试群。"
                  : "Automatically stages beta builds and alerts QA on CI pass."
              }
            />

            <div className="space-y-2 border-t border-[var(--tds-stroke)] pt-4">
              <div className="flex items-center justify-between text-xs text-[var(--tds-ink-muted)]">
                <span>{isZh ? "跨端卡片骨架占位" : "Multi-Terminal Skeleton"}</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--tds-brand-ink)]">
                  <TdsSpinner size={11} />
                  <span>{isZh ? "拉取配置" : "Loading"}</span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <TdsSkeleton className="col-span-5 h-3.5" />
                <TdsSkeleton className="col-span-7 h-3.5" />
              </div>
            </div>
          </TdsCard>

          <TdsCard className="space-y-4 p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "4. TDesign 平稳缓动曲线" : "4. TDesign Calm Deceleration Curve"}
              </h2>
              <TdsButton variant="outline" size="sm" onClick={replayMotion}>
                {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
                <span>{isZh ? "重放" : "Replay"}</span>
              </TdsButton>
            </div>
            <p className="text-xs leading-relaxed text-[var(--tds-ink-secondary)]">
              {isZh
                ? "使用 cubic-bezier(0.38, 0, 0.24, 1) 驱动按钮反馈、端视图切换与抽屉过渡，在桌面鼠标与移动手势间保持一致沉稳。"
                : "Powered by cubic-bezier(0.38, 0, 0.24, 1) for calm, zero-overshoot feedback across pointer and touch inputs."}
            </p>
            <div className="space-y-3 pt-1">
              {[
                { label: isZh ? "悬停与描边反馈 · 120ms" : "Hover & border snap · 120ms", ms: 120 },
                { label: isZh ? "端视图切换 · 200ms" : "Terminal view switch · 200ms", ms: 200 },
                { label: isZh ? "发布清单抽屉 · 240ms" : "Rollout drawer glide · 240ms", ms: 240 },
              ].map((t) => (
                <div key={`${t.ms}-${motionKey}`} className="space-y-1">
                  <div className="flex justify-between text-xs text-[var(--tds-ink-secondary)]">
                    <span>{t.label}</span>
                    <span style={{ fontFamily: "var(--tds-font-mono)" }} className="tds-tabular">
                      {t.ms}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--tds-bg-component)",
                      borderRadius: "var(--tds-radius-pill)",
                    }}
                    className="h-2 w-full overflow-hidden p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--tds-brand)",
                        borderRadius: "var(--tds-radius-pill)",
                        width: motionActive ? "100%" : "12%",
                        transition: `width ${t.ms * 2}ms cubic-bezier(0.38, 0, 0.24, 1)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </TdsCard>
        </div>
      </main>
    </div>
  );
}
