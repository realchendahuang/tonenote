import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Info,
  Layers,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room QingLian Cloud Ops emerald prism-grid mark SVG (zero TuSimple / Naive UI trademarks).
 */
export function QingLianMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="3" fill="var(--nve-primary)" />
      <path
        d="M9 22.5V9.5L16.5 22.5V9.5"
        stroke="var(--nve-ink-on-primary)"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="20.5" y="9.5" width="3" height="13" rx="0.5" fill="var(--nve-ink-on-primary)" />
    </svg>
  );
}

export function NaiveSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`nve-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function NaiveSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--nve-radius-sm)" }}
      className={`nve-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type NaiveButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "quaternary"
  | "dashed"
  | "error";
export type NaiveButtonSize = "sm" | "md" | "lg";

export function NaiveButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: NaiveButtonVariant;
  size?: NaiveButtonSize;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<NaiveButtonSize, string> = {
    sm: "h-7 px-2.5 text-xs gap-1.5",
    md: "h-8 px-3.5 text-xs gap-1.5 sm:text-[13px]",
    lg: "h-9 px-4 text-sm gap-2",
  };

  const styles: Record<NaiveButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--nve-primary)",
      color: "var(--nve-ink-on-primary)",
      borderColor: "var(--nve-primary)",
    },
    secondary: {
      backgroundColor: "var(--nve-primary-soft)",
      color: "var(--nve-primary-ink-soft)",
      borderColor: "transparent",
    },
    tertiary: {
      backgroundColor: "var(--nve-bg-subtle)",
      color: "var(--nve-ink-secondary)",
      borderColor: "transparent",
    },
    quaternary: {
      backgroundColor: "transparent",
      color: "var(--nve-ink-secondary)",
      borderColor: "transparent",
    },
    dashed: {
      backgroundColor: "var(--nve-bg-surface)",
      color: "var(--nve-ink)",
      borderColor: "var(--nve-border-strong)",
      borderStyle: "dashed",
    },
    error: {
      backgroundColor: "var(--nve-danger)",
      color: "var(--nve-ink-on-danger)",
      borderColor: "var(--nve-danger)",
    },
  };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...styles[variant],
        borderRadius: "var(--nve-radius-sm)",
        fontFamily: "var(--nve-font-sans)",
        ...style,
      }}
      className={`nve-ctrl nve-focus inline-flex items-center justify-center border font-medium whitespace-nowrap ${
        sizeClass[size]
      } ${
        isDisabled
          ? "cursor-not-allowed opacity-50"
          : variant === "quaternary"
            ? "cursor-pointer hover:bg-[var(--nve-bg-hover)]"
            : variant === "tertiary"
              ? "cursor-pointer hover:bg-[var(--nve-bg-hover)]"
              : "cursor-pointer hover:opacity-90 active:opacity-80"
      } ${className}`}
      {...rest}
    >
      {loading ? <NaiveSpinner size={12} /> : null}
      {children}
    </button>
  );
}

export type NaiveTone = "default" | "primary" | "info" | "success" | "warning" | "error";

export function NaiveTag({
  tone = "default",
  bordered = true,
  children,
}: {
  tone?: NaiveTone;
  bordered?: boolean;
  children: React.ReactNode;
}) {
  const toneMap: Record<NaiveTone, { bg: string; ink: string; border: string }> = {
    default: {
      bg: "var(--nve-bg-subtle)",
      ink: "var(--nve-ink-secondary)",
      border: "var(--nve-border)",
    },
    primary: {
      bg: "var(--nve-primary-soft)",
      ink: "var(--nve-primary-ink-soft)",
      border: "var(--nve-primary-border)",
    },
    info: {
      bg: "var(--nve-info-soft)",
      ink: "var(--nve-info-ink)",
      border: "var(--nve-info-border)",
    },
    success: {
      bg: "var(--nve-success-soft)",
      ink: "var(--nve-success-ink)",
      border: "var(--nve-success-border)",
    },
    warning: {
      bg: "var(--nve-warning-soft)",
      ink: "var(--nve-warning-ink)",
      border: "var(--nve-warning-border)",
    },
    error: {
      bg: "var(--nve-danger-soft)",
      ink: "var(--nve-danger-ink)",
      border: "var(--nve-danger-border)",
    },
  };

  const t = toneMap[tone];

  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.ink,
        borderColor: bordered ? t.border : "transparent",
        borderRadius: "var(--nve-radius-sm)",
      }}
      className="inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap"
    >
      {children}
    </span>
  );
}

export function NaiveCard({
  children,
  elevated = false,
  className = "",
}: {
  children: React.ReactNode;
  elevated?: boolean;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--nve-bg-elevated)" : "var(--nve-bg-surface)",
        borderColor: "var(--nve-border)",
        borderRadius: "var(--nve-radius-sm)",
        boxShadow: elevated ? "var(--nve-shadow-elevated)" : "var(--nve-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function NaiveInput({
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
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-xs font-medium text-[var(--nve-ink)]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={error ? "true" : undefined}
        style={{
          backgroundColor: disabled ? "var(--nve-bg-subtle)" : "var(--nve-bg-surface)",
          color: disabled ? "var(--nve-ink-disabled)" : "var(--nve-ink)",
          borderColor: error ? "var(--nve-danger)" : "var(--nve-border)",
          borderRadius: "var(--nve-radius-sm)",
        }}
        className={`nve-ctrl nve-focus h-8 w-full border px-2.5 text-xs sm:text-sm ${
          error ? "nve-input-error" : "hover:border-[var(--nve-border-focus)]"
        } ${disabled ? "cursor-not-allowed" : ""}`}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--nve-danger-ink)" }}
          className="inline-flex items-center gap-1 text-xs font-medium"
        >
          <AlertCircle size={12} />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-[11px] text-[var(--nve-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function NaiveSwitch({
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
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div className="text-xs font-medium text-[var(--nve-ink)] sm:text-sm">{label}</div>
        {description ? (
          <p className="mt-0.5 text-xs text-[var(--nve-ink-muted)]">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--nve-primary)" : "var(--nve-border-strong)",
          borderRadius: "var(--nve-radius-pill)",
        }}
        className={`nve-ctrl nve-focus relative inline-flex h-5 w-9 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--nve-ink-on-primary)" : "var(--nve-bg-surface)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="h-4 w-4 rounded-full transition-transform duration-150"
        />
      </button>
    </div>
  );
}

export function NaiveAlert({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "success" | "warning" | "error";
  title: string;
  children: React.ReactNode;
}) {
  const map = {
    info: {
      bg: "var(--nve-info-soft)",
      ink: "var(--nve-info-ink)",
      border: "var(--nve-info-border)",
      icon: <Info size={15} />,
    },
    success: {
      bg: "var(--nve-success-soft)",
      ink: "var(--nve-success-ink)",
      border: "var(--nve-success-border)",
      icon: <CheckCircle2 size={15} />,
    },
    warning: {
      bg: "var(--nve-warning-soft)",
      ink: "var(--nve-warning-ink)",
      border: "var(--nve-warning-border)",
      icon: <AlertCircle size={15} />,
    },
    error: {
      bg: "var(--nve-danger-soft)",
      ink: "var(--nve-danger-ink)",
      border: "var(--nve-danger-border)",
      icon: <AlertCircle size={15} />,
    },
  }[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      style={{
        backgroundColor: map.bg,
        borderColor: map.border,
        color: map.ink,
        borderRadius: "var(--nve-radius-sm)",
      }}
      className="flex items-start gap-2.5 border p-3 text-xs"
    >
      <span className="mt-0.5 shrink-0">{map.icon}</span>
      <div className="min-w-0 space-y-0.5">
        <div className="font-semibold">{title}</div>
        <div className="leading-relaxed opacity-95">{children}</div>
      </div>
    </div>
  );
}

export default function NaivePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [btnLoading, setBtnLoading] = React.useState(false);
  const [clusterId, setClusterId] = React.useState("sh-east-04");
  const [hasError, setHasError] = React.useState(false);
  const [hairlineMode, setHairlineMode] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const testAsync = () => {
    setBtnLoading(true);
    window.setTimeout(() => setBtnLoading(false), 900);
  };

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 45);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nve-bg-canvas)",
        color: "var(--nve-ink)",
        fontFamily: "var(--nve-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Primitives Bar */}
      <header
        style={{
          backgroundColor: "var(--nve-bg-surface)",
          borderColor: "var(--nve-border)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <QingLianMark className="h-7 w-7" />
            <div>
              <h1 className="text-sm font-semibold sm:text-base">
                {isZh ? "Naive UI · 翡翠微圆角原语实验室" : "Naive UI · Precision Primitives Lab"}
              </h1>
              <p className="text-xs text-[var(--nve-ink-muted)]">
                {isZh
                  ? "四级按钮层级 · 3px 微圆角标尺 · 1px 细丝边框 · 亮暗翡翠薄荷对偶"
                  : "4-tier button ladder · 3px micro-radii · 1px hairline borders · emerald-mint polarity"}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <NaiveTag tone="primary">3px Micro-Radius</NaiveTag>
            <NaiveTag tone="info">Vue 3 Precision</NaiveTag>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Section 1: 4-Tier Naive Button Hierarchy + States */}
        <NaiveCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nve-divider)] pb-3">
            <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
              <Layers size={15} style={{ color: "var(--nve-primary-ink)" }} />
              <span>
                {isZh
                  ? "1. Naive 四级按钮层级（primary / secondary / tertiary / quaternary + dashed / error）"
                  : "1. Naive 4-Tier Button Hierarchy (primary / secondary / tertiary / quaternary)"}
              </span>
            </h2>
            <NaiveTag tone="default">border-radius: 3px</NaiveTag>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NaiveButton variant="primary" onClick={testAsync}>
              <Sparkles size={13} />
              <span>{isZh ? "Primary 翡翠主按钮" : "Primary"}</span>
            </NaiveButton>
            <NaiveButton variant="secondary">
              <span>{isZh ? "Secondary 柔翠" : "Secondary"}</span>
            </NaiveButton>
            <NaiveButton variant="tertiary">
              <span>{isZh ? "Tertiary 轻灰" : "Tertiary"}</span>
            </NaiveButton>
            <NaiveButton variant="quaternary">
              <span>{isZh ? "Quaternary 幽灵" : "Quaternary"}</span>
            </NaiveButton>
            <NaiveButton variant="dashed">
              <span>{isZh ? "Dashed 虚线" : "Dashed"}</span>
            </NaiveButton>
            <NaiveButton variant="error">
              <span>{isZh ? "Error 危险操作" : "Error"}</span>
            </NaiveButton>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--nve-divider)] pt-3">
            <NaiveButton variant="primary" size="sm" loading={btnLoading} onClick={testAsync}>
              <span>
                {btnLoading
                  ? isZh
                    ? "下发配置中..."
                    : "Applying..."
                  : isZh
                    ? "测试 Loading 态"
                    : "Test Loading"}
              </span>
            </NaiveButton>
            <NaiveButton variant="secondary" size="sm" disabled>
              <span>{isZh ? "Disabled 禁用态" : "Disabled"}</span>
            </NaiveButton>
            <NaiveTag tone="primary">primary · emerald</NaiveTag>
            <NaiveTag tone="info">info · azure</NaiveTag>
            <NaiveTag tone="success">success · healthy</NaiveTag>
            <NaiveTag tone="warning">warning · throttle</NaiveTag>
            <NaiveTag tone="error">error · fault</NaiveTag>
            <NaiveTag tone="default" bordered={false}>
              borderless tag
            </NaiveTag>
          </div>
        </NaiveCard>

        {/* Section 2: 3px Micro-Radius & Hairline Architecture Specimen */}
        <NaiveCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold">
                {isZh
                  ? "2. 3px 微圆角与 1px 细丝表面阶梯"
                  : "2. 3px Micro-Radius & Whisper-Thin Hairline Ladder"}
              </h2>
              <p className="text-xs text-[var(--nve-ink-muted)]">
                {isZh
                  ? "使用 1px 细边框与低饱和度中性平面建立层级，而非厚重投影。"
                  : "Builds depth through whisper-thin 1px borders and clean neutral surface steps rather than heavy drop shadows."}
              </p>
            </div>
            <NaiveButton
              variant="tertiary"
              size="sm"
              onClick={() => setHairlineMode((prev) => !prev)}
            >
              <Cpu size={13} />
              <span>
                {hairlineMode
                  ? isZh
                    ? "当前：1px 细丝边框"
                    : "Mode: 1px Hairline"
                  : isZh
                    ? "当前：强调边框"
                    : "Mode: Strong Border"}
              </span>
            </NaiveButton>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                label: "xs · 2px",
                token: "--nve-radius-xs",
                bg: "var(--nve-bg-canvas)",
                desc: isZh ? "复选框 / 进度条" : "Checkboxes / ticks",
              },
              {
                label: "sm · 3px",
                token: "--nve-radius-sm",
                bg: "var(--nve-bg-surface)",
                desc: isZh ? "按钮 / 输入 / 卡片" : "Buttons / inputs / cards",
              },
              {
                label: "md · 4px",
                token: "--nve-radius-md",
                bg: "var(--nve-bg-elevated)",
                desc: isZh ? "抽屉 / 弹窗浮层" : "Drawers / modals",
              },
              {
                label: "emerald",
                token: "--nve-primary-soft",
                bg: "var(--nve-primary-soft)",
                desc: isZh ? "翡翠选中态表面" : "Selected emerald wash",
              },
            ].map((tile) => (
              <div
                key={tile.token}
                style={{
                  backgroundColor: tile.bg,
                  borderColor: hairlineMode ? "var(--nve-border)" : "var(--nve-border-strong)",
                  borderRadius:
                    tile.token === "--nve-primary-soft"
                      ? "var(--nve-radius-sm)"
                      : `var(${tile.token})`,
                }}
                className="space-y-1 border p-3"
              >
                <div
                  style={{ fontFamily: "var(--nve-font-mono)" }}
                  className="text-xs font-semibold text-[var(--nve-ink)]"
                >
                  {tile.label}
                </div>
                <div className="text-[11px] text-[var(--nve-ink-muted)]">{tile.desc}</div>
              </div>
            ))}
          </div>
        </NaiveCard>

        {/* Section 3 & 4: Form States / Skeletons & Motion Tracks */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <NaiveCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Sliders size={15} style={{ color: "var(--nve-primary-ink)" }} />
                <span>{isZh ? "3. 校验表单、开关与骨架屏" : "3. Form Validation & Skeletons"}</span>
              </h2>
              <NaiveButton variant="tertiary" size="sm" onClick={() => setHasError((v) => !v)}>
                {hasError
                  ? isZh
                    ? "恢复正常态"
                    : "Clear Error"
                  : isZh
                    ? "触发报错态"
                    : "Trigger Error"}
              </NaiveButton>
            </div>

            <NaiveInput
              id="nve-lab-cluster"
              label={isZh ? "目标算力集群标识" : "Target Compute Cluster ID"}
              hint={
                isZh
                  ? "采用 region-zone-index 格式（如 sh-east-04）"
                  : "Format: region-zone-index (e.g. sh-east-04)"
              }
              value={clusterId}
              onChange={setClusterId}
              error={
                hasError
                  ? isZh
                    ? "该集群已达到配额上限，请切换至备用可用区。"
                    : "Cluster reached active quota ceiling; pick a standby zone."
                  : undefined
              }
            />

            <NaiveSwitch
              checked={hairlineMode}
              onChange={setHairlineMode}
              label={isZh ? "启用 1px 细丝表格分割线" : "Use whisper-thin 1px table dividers"}
              description={
                isZh
                  ? "在高密度中英数据表中以 --nve-divider 保持极轻视觉噪声。"
                  : "Applies --nve-divider hairlines for low-noise bilingual table rows."
              }
            />

            <NaiveAlert
              tone={hasError ? "error" : "success"}
              title={
                hasError
                  ? isZh
                    ? "集群配额校验拦截"
                    : "Cluster Quota Blocked"
                  : isZh
                    ? "翡翠薄荷双极对比度达标"
                    : "Emerald-Mint Polarity Verified"
              }
            >
              {hasError
                ? isZh
                  ? "请更换可用区标识后重新发起调度请求。"
                  : "Select an available standby zone before retrying deployment."
                : isZh
                  ? "亮色 #117D44 (5.20:1) 与暗色 #63E2B7 配 #081C14 (11.03:1) 全线通过 WCAG AA。"
                  : "Light #117D44 (5.20:1) and Dark #63E2B7 on #081C14 (11.03:1) verified AA/AAA."}
            </NaiveAlert>

            <div className="space-y-2 border-t border-[var(--nve-divider)] pt-3">
              <div className="flex items-center justify-between text-xs text-[var(--nve-ink-muted)]">
                <span>{isZh ? "高密度数据表骨架占位" : "NDataTable Row Skeleton"}</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--nve-primary-ink)]">
                  <NaiveSpinner size={11} />
                  <span>{isZh ? "拉取遥测" : "Polling"}</span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <NaiveSkeleton className="col-span-4 h-3.5" />
                <NaiveSkeleton className="col-span-5 h-3.5" />
                <NaiveSkeleton className="col-span-3 h-3.5" />
              </div>
              <div className="grid grid-cols-12 gap-2">
                <NaiveSkeleton className="col-span-3 h-3.5" />
                <NaiveSkeleton className="col-span-6 h-3.5" />
                <NaiveSkeleton className="col-span-3 h-3.5" />
              </div>
            </div>
          </NaiveCard>

          <NaiveCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "4. Naive 精密平滑动效轨道" : "4. Naive Precision Motion Tracks"}
              </h2>
              <NaiveButton variant="secondary" size="sm" onClick={replayMotion}>
                {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
                <span>{isZh ? "重放曲线" : "Replay"}</span>
              </NaiveButton>
            </div>
            <p className="text-xs leading-relaxed text-[var(--nve-ink-secondary)]">
              {isZh
                ? "所有控件共享 cubic-bezier(0.4, 0, 0.2, 1) 精密平滑缓动：120ms 细丝边框点亮、200ms 面板淡入、240ms 节点抽屉滑移，克制零过冲。"
                : "Controls share cubic-bezier(0.4, 0, 0.2, 1): 120ms emerald border illumination, 200ms panel transition, and 240ms telemetry drawer glide with zero overshoot."}
            </p>
            <div className="space-y-3 pt-1">
              {[
                {
                  label: isZh ? "细丝边框与悬浮高亮 · 120ms" : "Hairline border & hover · 120ms",
                  ms: 120,
                },
                {
                  label: isZh ? "面板与筛选状态过渡 · 200ms" : "Panel & filter transition · 200ms",
                  ms: 200,
                },
                {
                  label: isZh ? "节点遥测抽屉滑入 · 240ms" : "Telemetry drawer glide · 240ms",
                  ms: 240,
                },
              ].map((track) => (
                <div key={`${track.ms}-${motionKey}`} className="space-y-1">
                  <div className="flex justify-between text-xs text-[var(--nve-ink-secondary)]">
                    <span>{track.label}</span>
                    <span style={{ fontFamily: "var(--nve-font-mono)" }} className="nve-tabular">
                      {track.ms}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--nve-bg-subtle)",
                      borderRadius: "var(--nve-radius-xs)",
                    }}
                    className="h-2 w-full overflow-hidden p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--nve-emerald-bright)",
                        borderRadius: "var(--nve-radius-xs)",
                        width: motionActive ? "100%" : "12%",
                        transition: `width ${track.ms * 2.1}ms cubic-bezier(0.4, 0, 0.2, 1)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </NaiveCard>
        </div>
      </main>
    </div>
  );
}
