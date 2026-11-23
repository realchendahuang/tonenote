import * as React from "react";
import {
  AlertCircle,
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  Columns3,
  Info,
  Layers,
  Minimize2,
  Maximize2,
  Palette,
  Play,
  Sliders,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";

export type AntLocale = "zh" | "en";
export type AntSeedId = "blue" | "purple" | "green" | "volcano";
export type AntDensity = "default" | "compact";

export const ANT_SEED_PRESETS: {
  id: AntSeedId;
  hex: string;
  zhName: string;
  enName: string;
  tokenName: string;
}[] = [
  {
    id: "blue",
    hex: "#1677ff",
    zhName: "拂晓蓝",
    enName: "Daybreak Blue",
    tokenName: "blue-6",
  },
  {
    id: "purple",
    hex: "#722ed1",
    zhName: "酱紫",
    enName: "Golden Purple",
    tokenName: "purple-6",
  },
  {
    id: "green",
    hex: "#52c41a",
    zhName: "极光绿",
    enName: "Polar Green",
    tokenName: "green-6",
  },
  {
    id: "volcano",
    hex: "#fa541c",
    zhName: "火山红",
    enName: "Volcano",
    tokenName: "volcano-6",
  },
];

/**
 * Clean-room geometric faceted prism mark (zero Ant Group / Ant Design trademarked logos).
 * Dynamically tints with the active Seed Color token (--ant-seed-primary).
 */
export function AntPrismMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <polygon
        points="12,2 21,7.2 21,16.8 12,22 3,16.8 3,7.2"
        stroke="var(--ant-seed-primary)"
        strokeWidth="1.8"
        fill="var(--ant-primary-bg)"
      />
      <path
        d="M12 2V12M12 12L21 7.2M12 12L3 7.2M12 12V22"
        stroke="var(--ant-seed-primary)"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="2.2" fill="var(--ant-primary)" />
    </svg>
  );
}

/**
 * Calibrated Ant Design 5 outlined icon wrapper (1.65px enterprise stroke weight).
 */
export function AntIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  const px = size === "md" ? 18 : size === "xs" ? 14 : 16;
  const stroke = size === "xs" ? 1.75 : 1.65;
  return <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} />;
}

/**
 * Dynamic ConfigProvider CSS Scope: applies data-ant-seed & data-ant-density across descendants.
 */
export function AntThemeScope({
  seed,
  density,
  className = "",
  children,
}: {
  seed: AntSeedId;
  density: AntDensity;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-ant-seed={seed}
      data-ant-density={density}
      style={{
        fontFamily: "var(--ant-font-sans)",
        fontSize: "var(--ant-font-base)",
      }}
      className={`min-h-screen bg-[var(--ant-bg-layout)] text-[var(--ant-text)] ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Live AntD 5 Seed Token & Compact Density Switcher Bar.
 */
export function AntSeedToolbar({
  seed,
  onSeedChange,
  density,
  onDensityChange,
  locale = "zh",
}: {
  seed: AntSeedId;
  onSeedChange: (next: AntSeedId) => void;
  density: AntDensity;
  onDensityChange: (next: AntDensity) => void;
  locale?: AntLocale;
}) {
  const isZh = locale === "zh";
  const activeSeed = ANT_SEED_PRESETS.find((p) => p.id === seed) ?? ANT_SEED_PRESETS[0];

  return (
    <div className="ant-card flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
      {/* Seed Color Switcher */}
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ant-text-secondary)]">
          <AntIcon icon={Palette} size="xs" />
          <span>{isZh ? "Seed 种子色" : "Seed Color"}</span>
        </span>

        <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label={isZh ? "种子色切换" : "Seed color presets"}>
          {ANT_SEED_PRESETS.map((preset) => {
            const active = preset.id === seed;
            return (
              <button
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSeedChange(preset.id)}
                className={`ant-btn-motion ant-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border px-2.5 py-1 text-xs font-medium ${
                  active
                    ? "border-[var(--ant-primary-border)] bg-[var(--ant-primary-bg)] text-[var(--ant-primary-text)]"
                    : "border-[var(--ant-border)] bg-[var(--ant-bg-container)] text-[var(--ant-text-secondary)] hover:border-[var(--ant-primary-border)] hover:text-[var(--ant-text)]"
                }`}
              >
                <span
                  style={{ backgroundColor: preset.hex }}
                  className="h-3 w-3 shrink-0 rounded-full ring-1 ring-black/15"
                />
                <span>{isZh ? preset.zhName : preset.enName}</span>
                <span
                  style={{ fontFamily: "var(--ant-font-mono)" }}
                  className="hidden text-[11px] opacity-85 sm:inline"
                >
                  {preset.hex}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Density Algorithm Toggle */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          style={{ fontFamily: "var(--ant-font-mono)" }}
          className="hidden text-[11px] text-[var(--ant-text-tertiary)] md:inline"
        >
          {activeSeed.tokenName} · {density === "compact" ? "28px / 12px" : "32px / 14px"}
        </span>
        <div
          className="inline-flex rounded-[6px] border border-[var(--ant-border)] bg-[var(--ant-bg-spotlight)] p-0.5"
          role="group"
          aria-label={isZh ? "密度算法" : "Density algorithm"}
        >
          {(
            [
              { id: "default", zh: "默认 Default", en: "Default", icon: Maximize2 },
              { id: "compact", zh: "紧凑 Compact", en: "Compact", icon: Minimize2 },
            ] as const
          ).map((mode) => {
            const active = density === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={active}
                onClick={() => onDensityChange(mode.id)}
                className={`ant-btn-motion ant-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-xs font-medium ${
                  active
                    ? "bg-[var(--ant-primary)] text-white"
                    : "text-[var(--ant-text-secondary)] hover:text-[var(--ant-text)]"
                }`}
              >
                <AntIcon icon={mode.icon} size="xs" />
                <span>{isZh ? mode.zh : mode.en}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Ant Design 5 Loading Spinner (respects prefers-reduced-motion).
 */
export function AntSpinner({
  size = "sm",
  label = "Loading",
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "md" ? "h-5 w-5" : size === "xs" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-label={label}
      className={`ant-spinner shrink-0 ${dim} ${className}`}
    />
  );
}

/**
 * Ant Design 5 Skeleton placeholder bar (4px radius, reduced-motion safe).
 */
export function AntSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`ant-skeleton ${className}`} />;
}

/**
 * Authentic Ant Design 5 Button responding to Seed Color & Compact Density.
 */
export interface AntButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "default" | "dashed" | "text" | "danger";
  size?: "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
}

export function AntButton({
  variant = "default",
  size = "md",
  loading = false,
  disabled,
  icon,
  className = "",
  children,
  style,
  ...props
}: AntButtonProps) {
  const styles: Record<NonNullable<AntButtonProps["variant"]>, string> = {
    primary:
      "border border-transparent bg-[var(--ant-primary)] text-[var(--ant-text-on-primary)] hover:bg-[var(--ant-primary-hover)] active:bg-[var(--ant-primary-active)]",
    default:
      "border border-[var(--ant-border)] bg-[var(--ant-bg-container)] text-[var(--ant-text)] hover:border-[var(--ant-primary-hover)] hover:text-[var(--ant-primary-text)]",
    dashed:
      "border border-dashed border-[var(--ant-border)] bg-[var(--ant-bg-container)] text-[var(--ant-text)] hover:border-[var(--ant-primary-hover)] hover:text-[var(--ant-primary-text)]",
    text:
      "border border-transparent bg-transparent text-[var(--ant-primary-text)] hover:bg-[var(--ant-primary-bg)]",
    danger:
      "border border-transparent bg-[var(--ant-error-solid)] text-white hover:bg-[var(--ant-error-hover)]",
  };

  return (
    <button
      type="button"
      disabled={Boolean(disabled || loading)}
      aria-busy={loading || undefined}
      style={{
        height: size === "lg" ? "var(--ant-control-h-lg)" : "var(--ant-control-h)",
        paddingInline: "var(--ant-control-px)",
        borderRadius: size === "lg" ? "var(--ant-radius-lg)" : "var(--ant-radius)",
        boxShadow: variant === "primary" ? "var(--ant-primary-shadow)" : undefined,
        fontSize: "var(--ant-font-base)",
        ...style,
      }}
      className={[
        "ant-btn-motion ant-focus inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap font-medium disabled:cursor-not-allowed disabled:opacity-55",
        styles[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <AntSpinner size="xs" /> : icon ? <span className="shrink-0">{icon}</span> : null}
      <span>{children}</span>
    </button>
  );
}

/**
 * Ant Design 5 Semantic Tag (4px soft-tinted badge).
 */
export type AntTagTone = "primary" | "success" | "warning" | "error" | "default";

export function AntTag({
  tone = "default",
  icon,
  children,
}: {
  tone?: AntTagTone;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  const toneMap: Record<AntTagTone, { bg: string; border: string; fg: string }> = {
    primary: {
      bg: "var(--ant-primary-bg)",
      border: "var(--ant-primary-border)",
      fg: "var(--ant-primary-text)",
    },
    success: {
      bg: "var(--ant-success-bg)",
      border: "var(--ant-success-border)",
      fg: "var(--ant-success-text)",
    },
    warning: {
      bg: "var(--ant-warning-bg)",
      border: "var(--ant-warning-border)",
      fg: "var(--ant-warning-text)",
    },
    error: {
      bg: "var(--ant-error-bg)",
      border: "var(--ant-error-border)",
      fg: "var(--ant-error-text)",
    },
    default: {
      bg: "var(--ant-bg-spotlight)",
      border: "var(--ant-border)",
      fg: "var(--ant-text-secondary)",
    },
  };
  const t = toneMap[tone];

  return (
    <span
      style={{
        backgroundColor: t.bg,
        borderColor: t.border,
        color: t.fg,
        borderRadius: "var(--ant-radius-sm)",
      }}
      className="inline-flex items-center gap-1.5 whitespace-nowrap border px-2 py-0.5 text-xs font-medium leading-5"
    >
      {icon ? <span className="shrink-0">{icon}</span> : null}
      <span>{children}</span>
    </span>
  );
}

/**
 * Authentic Ant Design Badge Status Dot (Processing pulse / Success / Warning / Error / Default).
 */
export type AntStatusKind = "processing" | "success" | "warning" | "error" | "default";

export function AntStatusDot({
  status,
  label,
}: {
  status: AntStatusKind;
  label: string;
}) {
  const dotColor: Record<AntStatusKind, string> = {
    processing: "var(--ant-seed-primary)",
    success: "var(--ant-success)",
    warning: "var(--ant-warning)",
    error: "var(--ant-error)",
    default: "var(--ant-text-tertiary)",
  };

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-medium text-[var(--ant-text)] sm:text-sm">
      <span className="relative inline-flex h-2 w-2 shrink-0">
        <span
          style={{ backgroundColor: dotColor[status] }}
          className={`relative inline-block h-2 w-2 rounded-full ${
            status === "processing" ? "ant-status-processing" : ""
          }`}
        />
      </span>
      <span>{label}</span>
    </span>
  );
}

/**
 * Authentic Ant Design 5 Alert Banner (8px radius, 1px tinted border, dismissible).
 */
export function AntAlert({
  type = "info",
  message,
  description,
  onClose,
}: {
  type?: "info" | "success" | "warning" | "error";
  message: string;
  description?: string;
  onClose?: () => void;
}) {
  const map = {
    info: {
      bg: "var(--ant-info-bg)",
      border: "var(--ant-info-border)",
      fg: "var(--ant-info-text)",
      icon: Info,
    },
    success: {
      bg: "var(--ant-success-bg)",
      border: "var(--ant-success-border)",
      fg: "var(--ant-success-text)",
      icon: CheckCircle2,
    },
    warning: {
      bg: "var(--ant-warning-bg)",
      border: "var(--ant-warning-border)",
      fg: "var(--ant-warning-text)",
      icon: AlertTriangle,
    },
    error: {
      bg: "var(--ant-error-bg)",
      border: "var(--ant-error-border)",
      fg: "var(--ant-error-text)",
      icon: AlertCircle,
    },
  }[type];

  return (
    <div
      role={type === "error" || type === "warning" ? "alert" : "status"}
      style={{
        backgroundColor: map.bg,
        borderColor: map.border,
        borderRadius: "var(--ant-radius-lg)",
      }}
      className="flex items-start justify-between gap-3 border px-3.5 py-2.5"
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span style={{ color: map.fg }} className="mt-0.5 shrink-0">
          <AntIcon icon={map.icon} size="sm" />
        </span>
        <div className="min-w-0">
          <div style={{ color: map.fg }} className="text-sm font-semibold leading-snug">
            {message}
          </div>
          {description ? (
            <p className="mt-0.5 text-xs leading-relaxed text-[var(--ant-text-secondary)]">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close alert"
          className="ant-focus shrink-0 cursor-pointer rounded p-0.5 text-[var(--ant-text-secondary)] hover:bg-[var(--ant-bg-fill)] hover:text-[var(--ant-text)]"
        >
          <AntIcon icon={X} size="xs" />
        </button>
      ) : null}
    </div>
  );
}

/**
 * Authentic Ant Design 5 Form Input with Validation States (default / success / warning / error).
 */
export type AntValidateStatus = "default" | "success" | "warning" | "error";

export function AntInputField({
  id,
  label,
  status = "default",
  feedback,
  required,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  status?: AntValidateStatus;
  feedback?: string;
  required?: boolean;
}) {
  const statusStyles: Record<
    AntValidateStatus,
    { border?: string; text: string; icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }> }
  > = {
    default: { text: "var(--ant-text-tertiary)" },
    success: { border: "var(--ant-success)", text: "var(--ant-success-text)", icon: CheckCircle2 },
    warning: { border: "var(--ant-warning)", text: "var(--ant-warning-text)", icon: AlertTriangle },
    error: { border: "var(--ant-error)", text: "var(--ant-error-text)", icon: XCircle },
  };
  const s = statusStyles[status];

  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-medium text-[var(--ant-text)] sm:text-sm"
      >
        {required ? (
          <span className="mr-1 text-[var(--ant-error-text)]" aria-hidden="true">
            *
          </span>
        ) : null}
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          aria-invalid={status === "error" || undefined}
          style={{
            height: "var(--ant-control-h)",
            borderColor: s.border,
            fontSize: "var(--ant-font-base)",
          }}
          className="ant-input w-full px-3 pr-9"
          {...props}
        />
        {s.icon ? (
          <span
            style={{ color: s.text }}
            className="pointer-events-none absolute right-2.5 flex items-center"
          >
            <AntIcon icon={s.icon} size="sm" />
          </span>
        ) : null}
      </div>
      {feedback ? (
        <p style={{ color: s.text }} className="text-xs leading-snug">
          {feedback}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Authentic Ant Design 5 Steps Component (Wait / Process / Finish indicators + rail).
 */
export function AntSteps({
  steps,
  current,
  onChange,
}: {
  steps: { title: string; description?: string }[];
  current: number;
  onChange?: (idx: number) => void;
}) {
  return (
    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, idx) => {
        const isDone = idx < current;
        const isActive = idx === current;
        return (
          <li key={step.title} className="min-w-0">
            <button
              type="button"
              onClick={() => onChange?.(idx)}
              className={`ant-btn-motion ant-focus flex w-full cursor-pointer items-start gap-2.5 rounded-[8px] border p-2.5 text-left ${
                isActive
                  ? "border-[var(--ant-primary-border)] bg-[var(--ant-primary-bg)]"
                  : "border-[var(--ant-border-secondary)] bg-[var(--ant-bg-container)] hover:border-[var(--ant-border)]"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                  isActive
                    ? "bg-[var(--ant-primary)] text-white"
                    : isDone
                      ? "border border-[var(--ant-primary-border)] bg-[var(--ant-primary-bg)] text-[var(--ant-primary-text)]"
                      : "bg-[var(--ant-bg-fill)] text-[var(--ant-text-secondary)]"
                }`}
              >
                {isDone ? <AntIcon icon={Check} size="xs" /> : idx + 1}
              </span>
              <div className="min-w-0">
                <div
                  className={`truncate text-sm font-semibold ${
                    isActive
                      ? "text-[var(--ant-primary-text)]"
                      : "text-[var(--ant-text)]"
                  }`}
                >
                  {step.title}
                </div>
                {step.description ? (
                  <div className="mt-0.5 truncate text-xs text-[var(--ant-text-tertiary)]">
                    {step.description}
                  </div>
                ) : null}
              </div>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Authentic Ant Design 5 Slide-over Right Drawer.
 */
export function AntDrawer({
  open,
  title,
  onClose,
  footer,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      onClick={onClose}
    >
      <div
        style={{
          boxShadow: "var(--ant-shadow-drawer)",
          fontFamily: "var(--ant-font-sans)",
        }}
        onClick={(e) => e.stopPropagation()}
        className="ant-drawer-enter flex h-full w-full max-w-md flex-col bg-[var(--ant-bg-elevated)] text-[var(--ant-text)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--ant-border-secondary)] px-5 py-4">
          <h3 className="min-w-0 truncate text-base font-semibold text-[var(--ant-text)]">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="ant-focus shrink-0 cursor-pointer rounded p-1 text-[var(--ant-text-secondary)] hover:bg-[var(--ant-bg-fill)] hover:text-[var(--ant-text)]"
          >
            <AntIcon icon={X} size="sm" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer ? (
          <div className="flex items-center justify-end gap-2 border-t border-[var(--ant-border-secondary)] px-5 py-3">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ============================================================================
 * Interactive Ant Design 5 Primitives & Motion Lab (Default Scene Export)
 * ============================================================================ */

export default function AntDesignPrimitivesDemo({
  locale = "zh",
}: {
  locale?: AntLocale;
}) {
  const isZh = locale === "zh";

  const [seed, setSeed] = React.useState<AntSeedId>("blue");
  const [density, setDensity] = React.useState<AntDensity>("default");
  const [loadingDemo, setLoadingDemo] = React.useState(false);

  // Interactive Validation Playground
  const [serviceCode, setServiceCode] = React.useState("ant-billing-v5");
  const [qpsQuota, setQpsQuota] = React.useState("8500");
  const [webhookUrl, setWebhookUrl] = React.useState("http://insecure-endpoint");

  // Interactive Notification Stack (bilingual entries for instant hot locale switching)
  const [notices, setNotices] = React.useState<
    {
      id: number;
      type: "info" | "success" | "warning" | "error";
      titleZh: string;
      titleEn: string;
      descZh: string;
      descEn: string;
    }[]
  >([
    {
      id: 1,
      type: "success",
      titleZh: "Seed Token 派生完成",
      titleEn: "Seed Token derivation synced",
      descZh: "当前种子色已实时映射为主按钮、边框与浅色徽章。",
      descEn: "Active seed color propagated to buttons, borders, and tinted pills.",
    },
  ]);

  // Motion Lab state
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceOn, setRaceOn] = React.useState(true);
  const [raceTick, setRaceTick] = React.useState(0);

  const activePreset = ANT_SEED_PRESETS.find((p) => p.id === seed) ?? ANT_SEED_PRESETS[0];

  const serviceOk = /^[a-z0-9-]+$/.test(serviceCode.trim()) && serviceCode.trim().length >= 4;
  const qpsNum = Number(qpsQuota);
  const qpsStatus: AntValidateStatus =
    Number.isNaN(qpsNum) || qpsNum <= 0
      ? "error"
      : qpsNum > 5000
        ? "warning"
        : "success";
  const urlStatus: AntValidateStatus = webhookUrl.startsWith("https://")
    ? "success"
    : "error";

  const pushNotice = (type: "info" | "success" | "warning" | "error") => {
    const id = Date.now();
    const copy = {
      info: {
        titleZh: "配置快照已生成",
        titleEn: "Token snapshot generated",
        descZh: `种子色 ${activePreset.hex} · 密度 ${density}`,
        descEn: `Seed ${activePreset.hex} · algorithm ${density}`,
      },
      success: {
        titleZh: "发布校验通过",
        titleEn: "Validation passed",
        descZh: "所有企业控件已同步最新主题算法。",
        descEn: "All enterprise controls synced cleanly.",
      },
      warning: {
        titleZh: "高并发配额提示",
        titleEn: "High quota advisory",
        descZh: "当前 QPS 配额高于 5000，建议开启限流保护。",
        descEn: "QPS quota exceeds 5000; enable burst protection.",
      },
      error: {
        titleZh: "Webhook 协议校验失败",
        titleEn: "Webhook protocol error",
        descZh: "生产回调地址必须使用 HTTPS 加密协议。",
        descEn: "Production webhook endpoint must use HTTPS.",
      },
    }[type];
    setNotices((prev) => [{ id, type, ...copy }, ...prev].slice(0, 3));
  };

  const replayMotion = () => {
    setRaceOn(false);
    setRaceTick((t) => t + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setRaceOn(true));
    });
  };

  const speedScale = slowMo ? 2.8 : 1;
  const motionTracks = [
    {
      id: "ease-in-out",
      token: "motionEaseInOut · 200ms",
      label: isZh ? "主交互曲线（按钮 / 输入 / 密度切换）" : "Primary Interaction (Buttons, Inputs, Tabs)",
      curve: "cubic-bezier(0.645, 0.045, 0.355, 1)",
      ms: 200,
    },
    {
      id: "ease-out-circ",
      token: "motionEaseOutCirc · 300ms",
      label: isZh ? "抽屉与弹窗入场（Drawer / Modal）" : "Drawer & Modal Slide Entrance",
      curve: "cubic-bezier(0.08, 0.82, 0.17, 1)",
      ms: 300,
    },
    {
      id: "ease-out-back",
      token: "motionEaseOutBack · 220ms",
      label: isZh ? "轻回弹通知卡片（Notification / Popover）" : "Subtle Popover & Notification Arrival",
      curve: "cubic-bezier(0.12, 0.4, 0.29, 1.46)",
      ms: 220,
    },
    {
      id: "ease-out-quint",
      token: "motionEaseOutQuint · 240ms",
      label: isZh ? "下拉选择器展开（Select / Dropdown）" : "Dropdown & Select Expansion",
      curve: "cubic-bezier(0.23, 1, 0.32, 1)",
      ms: 240,
    },
  ];

  return (
    <AntThemeScope seed={seed} density={density}>
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-6 sm:px-6">
        {/* Top Live Seed Token + Density ConfigProvider Bar */}
        <AntSeedToolbar
          seed={seed}
          onSeedChange={setSeed}
          density={density}
          onDensityChange={setDensity}
          locale={locale}
        />

        {/* Hero Card */}
        <section
          style={{ padding: "var(--ant-card-pad)" }}
          className="ant-card"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ant-text)]">
                  <AntPrismMark className="h-6 w-6" />
                  <span>Ant Design 5</span>
                </span>
                <AntTag tone="primary" icon={<AntIcon icon={Sparkles} size="xs" />}>
                  {isZh ? "Seed Token 动态引擎" : "Dynamic Seed Token Engine"}
                </AntTag>
                <AntTag tone="default">
                  {density === "compact"
                    ? isZh
                      ? "紧凑算法 Compact"
                      : "Compact Algorithm"
                    : isZh
                      ? "默认算法 Default"
                      : "Default Algorithm"}
                </AntTag>
              </div>
              <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ant-text)] sm:text-3xl">
                {isZh
                  ? "种子令牌、双密度算法与中台原语实验室"
                  : "Seed Token Architecture, Density & Motion Lab"}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ant-text-secondary)]">
                {isZh
                  ? "点击顶部 4 组官方种子色（拂晓蓝、酱紫、极光绿、火山红）或切换 Default / Compact 密度（32px/14px ↔ 28px/12px），观察按钮高度、悬停提亮、卡片留白、加载态与动效曲线实时联动。"
                  : "Switch among Daybreak Blue, Golden Purple, Polar Green, and Volcano or toggle Default vs Compact density (32px/14px ↔ 28px/12px) to inspect real-time Seed→Map derivation across every control."}
              </p>
            </div>

            {/* Live Derived Token Readout */}
            <div className="min-w-0 w-full rounded-[8px] border border-[var(--ant-border-secondary)] bg-[var(--ant-bg-spotlight)] p-3 sm:w-auto sm:min-w-[260px]">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ant-text-secondary)]">
                <AntIcon icon={Layers} size="xs" />
                <span>{isZh ? "实时派生 Token 映射" : "Live Derived Map Tokens"}</span>
              </div>
              <dl
                style={{ fontFamily: "var(--ant-font-mono)" }}
                className="mt-2 space-y-1 text-xs"
              >
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--ant-text-tertiary)]">colorPrimary</dt>
                  <dd className="inline-flex items-center gap-1.5 font-semibold text-[var(--ant-text)]">
                    <span
                      style={{ backgroundColor: activePreset.hex }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                    <span>{activePreset.hex}</span>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--ant-text-tertiary)]">controlHeight</dt>
                  <dd className="font-semibold text-[var(--ant-text)]">
                    {density === "compact" ? "28px" : "32px"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--ant-text-tertiary)]">fontSize</dt>
                  <dd className="font-semibold text-[var(--ant-text)]">
                    {density === "compact" ? "12px" : "14px"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--ant-text-tertiary)]">borderRadiusLG</dt>
                  <dd className="font-semibold text-[var(--ant-text)]">8px</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Row 2: Buttons / Status Dots / Tags + Form Validation States */}
        <div
          style={{ gap: "var(--ant-section-gap)" }}
          className="grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Controls & Status Dots */}
          <section
            style={{ padding: "var(--ant-card-pad)" }}
            className="ant-card min-w-0 space-y-4 lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--ant-text)]">
                <AntIcon icon={Columns3} size="sm" className="text-[var(--ant-primary-text)]" />
                <span>{isZh ? "按钮层级与状态圆点" : "Buttons, Tags & Status Dots"}</span>
              </h2>
              <span
                style={{ fontFamily: "var(--ant-font-mono)" }}
                className="text-xs text-[var(--ant-text-tertiary)]"
              >
                01 / CONTROLS
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <AntButton
                variant="primary"
                loading={loadingDemo}
                onClick={() => pushNotice("success")}
              >
                {loadingDemo
                  ? isZh
                    ? "提交中..."
                    : "Submitting..."
                  : isZh
                    ? "主按钮 Primary"
                    : "Primary"}
              </AntButton>
              <AntButton
                variant="default"
                onClick={() => setLoadingDemo((v) => !v)}
              >
                {loadingDemo
                  ? isZh
                    ? "恢复按钮常态"
                    : "Reset Loading"
                  : isZh
                    ? "预览加载态"
                    : "Preview Loading"}
              </AntButton>
              <AntButton
                variant="dashed"
                onClick={() => pushNotice("warning")}
              >
                {isZh ? "虚线 Dashed" : "Dashed"}
              </AntButton>
              <AntButton
                variant="text"
                onClick={() => pushNotice("info")}
              >
                {isZh ? "文字 Text" : "Text"}
              </AntButton>
              <AntButton
                variant="danger"
                onClick={() => pushNotice("error")}
              >
                {isZh ? "危险 Danger" : "Danger"}
              </AntButton>
            </div>

            {loadingDemo ? (
              <div className="rounded-[6px] border border-[var(--ant-border-secondary)] bg-[var(--ant-bg-spotlight)] p-3 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ant-text-secondary)]">
                  <AntSpinner size="xs" />
                  <span>
                    {isZh
                      ? "正在同步服务元数据（Spinner + Skeleton 占位态）"
                      : "Syncing service metadata (Spinner + Skeleton loading state)"}
                  </span>
                </div>
                <AntSkeleton className="h-3.5 w-3/4" />
                <AntSkeleton className="h-3.5 w-1/2" />
              </div>
            ) : null}

            <div className="border-t border-[var(--ant-border-secondary)] pt-3">
              <div className="mb-2 text-xs font-medium text-[var(--ant-text-secondary)]">
                {isZh ? "状态圆点（Processing 动态脉冲）" : "Status Dots (Animated Processing)"}
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <AntStatusDot
                  status="processing"
                  label={isZh ? "运行中 Processing" : "Processing"}
                />
                <AntStatusDot
                  status="success"
                  label={isZh ? "已完成 Success" : "Success"}
                />
                <AntStatusDot
                  status="warning"
                  label={isZh ? "待处理 Warning" : "Warning"}
                />
                <AntStatusDot
                  status="error"
                  label={isZh ? "异常 Error" : "Error"}
                />
                <AntStatusDot
                  status="default"
                  label={isZh ? "已归档 Default" : "Default"}
                />
              </div>
            </div>

            <div className="border-t border-[var(--ant-border-secondary)] pt-3">
              <div className="mb-2 text-xs font-medium text-[var(--ant-text-secondary)]">
                {isZh ? "语义标签（随种子色派生）" : "Semantic & Derived Seed Tags"}
              </div>
              <div className="flex flex-wrap gap-2">
                <AntTag tone="primary">
                  {isZh ? `种子派生 · ${activePreset.zhName}` : `Seed · ${activePreset.enName}`}
                </AntTag>
                <AntTag tone="success" icon={<AntIcon icon={CheckCircle2} size="xs" />}>
                  {isZh ? "已上线" : "Healthy"}
                </AntTag>
                <AntTag tone="warning" icon={<AntIcon icon={AlertTriangle} size="xs" />}>
                  {isZh ? "灰度中" : "Canary"}
                </AntTag>
                <AntTag tone="error" icon={<AntIcon icon={XCircle} size="xs" />}>
                  {isZh ? "已熔断" : "Tripped"}
                </AntTag>
                <AntTag tone="default">{isZh ? "只读快照" : "Read-only"}</AntTag>
              </div>
            </div>
          </section>

          {/* Form Validation States (Success / Warning / Error) */}
          <section
            style={{ padding: "var(--ant-card-pad)" }}
            className="ant-card min-w-0 space-y-3.5 lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--ant-text)]">
                <AntIcon icon={Sliders} size="sm" className="text-[var(--ant-primary-text)]" />
                <span>
                  {isZh
                    ? "表单实时三态校验（Success / Warning / Error）"
                    : "Live Form Validation (Success / Warning / Error)"}
                </span>
              </h2>
              <span
                style={{ fontFamily: "var(--ant-font-mono)" }}
                className="text-xs text-[var(--ant-text-tertiary)]"
              >
                02 / VALIDATION
              </span>
            </div>

            <AntInputField
              id="ant-prim-service"
              required
              label={isZh ? "服务标识（Success 示例）" : "Service Slug (Success state)"}
              value={serviceCode}
              onChange={(e) => setServiceCode(e.target.value)}
              status={serviceOk ? "success" : "error"}
              feedback={
                serviceOk
                  ? isZh
                    ? "校验通过：命名符合小写字母与连字符规范。"
                    : "Validated: matches lowercase kebab-case registry rules."
                  : isZh
                    ? "请输入至少 4 位小写字母、数字或连字符。"
                    : "Use at least 4 lowercase letters, digits, or hyphens."
              }
            />

            <AntInputField
              id="ant-prim-qps"
              label={isZh ? "峰值 QPS 配额（Warning 示例）" : "Peak QPS Quota (Warning state)"}
              value={qpsQuota}
              onChange={(e) => setQpsQuota(e.target.value)}
              status={qpsStatus}
              feedback={
                qpsStatus === "warning"
                  ? isZh
                    ? "预警：当前配额超过 5000 QPS，将触发弹性扩容计费。"
                    : "Warning: exceeds 5000 QPS baseline and enables burst billing."
                  : qpsStatus === "success"
                    ? isZh
                      ? "配额处于常规免费额度内。"
                      : "Within standard quota envelope."
                    : isZh
                      ? "请输入有效的正整数配额。"
                      : "Enter a positive numeric QPS value."
              }
            />

            <AntInputField
              id="ant-prim-webhook"
              required
              label={isZh ? "生产 Webhook 地址（Error 示例）" : "Production Webhook (Error state)"}
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              status={urlStatus}
              feedback={
                urlStatus === "error"
                  ? isZh
                    ? "错误：必须以 https:// 开头（改为 https:// 即可通过校验）。"
                    : "Error: endpoint must start with https:// (edit to https:// to clear)."
                  : isZh
                    ? "TLS 1.3 加密回调地址校验通过。"
                    : "HTTPS endpoint verified."
              }
            />
          </section>
        </div>

        {/* Row 3: Alert & Notification Banner Stack + Live Motion Lab */}
        <div
          style={{ gap: "var(--ant-section-gap)" }}
          className="grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Notification & Alert Stack */}
          <section
            style={{ padding: "var(--ant-card-pad)" }}
            className="ant-card min-w-0 space-y-3 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--ant-text)]">
                <AntIcon icon={Bell} size="sm" className="text-[var(--ant-primary-text)]" />
                <span>{isZh ? "Notification 与 Alert 横幅" : "Alerts & Notifications"}</span>
              </h2>
              <div className="flex flex-wrap gap-1.5">
                <AntButton
                  variant="default"
                  onClick={() => pushNotice("info")}
                >
                  {isZh ? "触发通知" : "Push Notice"}
                </AntButton>
              </div>
            </div>

            <div className="space-y-2.5">
              {notices.map((n) => (
                <div key={n.id} className="ant-notice-enter">
                  <AntAlert
                    type={n.type}
                    message={isZh ? n.titleZh : n.titleEn}
                    description={isZh ? n.descZh : n.descEn}
                    onClose={() =>
                      setNotices((prev) => prev.filter((item) => item.id !== n.id))
                    }
                  />
                </div>
              ))}
              {notices.length === 0 ? (
                <AntAlert
                  type="info"
                  message={isZh ? "暂无待阅通知" : "All notifications cleared"}
                  description={
                    isZh
                      ? "点击上方按钮可重新派发通知卡片。"
                      : "Click Push Notice above to fire a new AntD notification."
                  }
                />
              ) : null}
            </div>
          </section>

          {/* Live AntD 5 cubic-bezier(0.645, 0.045, 0.355, 1) Motion Lab */}
          <section
            style={{ padding: "var(--ant-card-pad)" }}
            className="ant-card min-w-0 space-y-4 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-[var(--ant-text)]">
                  {isZh
                    ? "AntD 5 动效实验室 · cubic-bezier(0.645, 0.045, 0.355, 1)"
                    : "AntD 5 Motion Lab · cubic-bezier(0.645, 0.045, 0.355, 1)"}
                </h2>
                <p className="text-xs text-[var(--ant-text-secondary)]">
                  {isZh
                    ? "实测 ant.design 四条核心曲线对比，支持 2.8x 慢动作观察加减速特征。"
                    : "Live-measured ant.design curves compared side by side with 2.8x slow-motion toggle."}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <AntButton
                  variant={slowMo ? "primary" : "default"}
                  onClick={() => {
                    setSlowMo((v) => !v);
                    replayMotion();
                  }}
                >
                  {slowMo ? "2.8x Slow-Mo" : "1.0x Real-Time"}
                </AntButton>
                <AntButton
                  variant="primary"
                  icon={<AntIcon icon={Play} size="xs" />}
                  onClick={replayMotion}
                >
                  {isZh ? "重放" : "Replay"}
                </AntButton>
              </div>
            </div>

            <div key={raceTick} className="space-y-3">
              {motionTracks.map((tr) => (
                <div
                  key={tr.id}
                  className="rounded-[6px] border border-[var(--ant-border-secondary)] bg-[var(--ant-bg-spotlight)] p-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[var(--ant-text)]">{tr.label}</span>
                    <code
                      style={{ fontFamily: "var(--ant-font-mono)" }}
                      className="text-[11px] text-[var(--ant-primary-text)]"
                    >
                      {tr.curve}
                    </code>
                  </div>
                  <div className="relative mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--ant-bg-fill)]">
                    <div
                      style={{
                        width: raceOn ? "100%" : "8%",
                        backgroundColor: "var(--ant-primary)",
                        transitionProperty: "width",
                        transitionDuration: `${Math.round(tr.ms * speedScale)}ms`,
                        transitionTimingFunction: tr.curve,
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </AntThemeScope>
  );
}
