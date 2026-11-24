import {
  AlertCircle,
  Bookmark,
  Box,
  CheckCircle2,
  FileText,
  Grid,
  Info,
  Play,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room StoryBench bookmark-stage geometric mark SVG (zero Storybook trademarks).
 */
export function StoryBenchMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--sbk-primary)" />
      <path
        d="M10 7.5H22V24.5L16 20.5L10 24.5V7.5Z"
        stroke="var(--sbk-ink-on-primary)"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="13.5" r="2.2" fill="var(--sbk-ink-on-primary)" />
    </svg>
  );
}

export function StorySpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`sbk-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function StorySkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--sbk-radius-sm)" }}
      className={`sbk-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type StoryButtonVariant =
  | "primary"
  | "secondary"
  | "soft-coral"
  | "soft-cyan"
  | "outline"
  | "ghost"
  | "danger";
export type StoryButtonSize = "xs" | "sm" | "md" | "lg";

export interface StoryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: StoryButtonVariant;
  size?: StoryButtonSize;
  loading?: boolean;
}

export function StoryButton({
  variant = "primary",
  size = "sm",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: StoryButtonProps) {
  const isDisabled = disabled || loading;
  const [hovered, setHovered] = React.useState(false);

  const sizeClass: Record<StoryButtonSize, string> = {
    xs: "h-7 px-2.5 text-[11.5px] gap-1.5",
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-9 px-3.5 text-[13px] gap-1.5",
    lg: "h-10 px-4 text-sm gap-2",
  };

  const getVariantStyle = (): React.CSSProperties => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--sbk-primary-hover)" : "var(--sbk-primary)",
          color: "var(--sbk-ink-on-primary)",
          borderColor: hovered && !isDisabled ? "var(--sbk-primary-hover)" : "var(--sbk-primary)",
        };
      case "secondary":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--sbk-secondary-hover)" : "var(--sbk-secondary)",
          color: "var(--sbk-ink-on-secondary)",
          borderColor:
            hovered && !isDisabled ? "var(--sbk-secondary-hover)" : "var(--sbk-secondary)",
        };
      case "soft-coral":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--sbk-primary-soft-hover)" : "var(--sbk-primary-soft)",
          color: "var(--sbk-primary-ink-soft)",
          borderColor: "var(--sbk-primary-border)",
        };
      case "soft-cyan":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--sbk-cyan-soft-hover)" : "var(--sbk-cyan-soft)",
          color: "var(--sbk-cyan-ink-soft)",
          borderColor: "var(--sbk-cyan-border)",
        };
      case "outline":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--sbk-bg-hover)" : "var(--sbk-bg-surface)",
          color: "var(--sbk-ink)",
          borderColor: "var(--sbk-border-strong)",
        };
      case "ghost":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--sbk-bg-hover)" : "transparent",
          color: "var(--sbk-ink)",
          borderColor: "transparent",
        };
      case "danger":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--sbk-danger-hover)" : "var(--sbk-danger)",
          color: "var(--sbk-ink-on-danger)",
          borderColor: hovered && !isDisabled ? "var(--sbk-danger-hover)" : "var(--sbk-danger)",
        };
    }
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={(e) => {
        setHovered(true);
        rest.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        rest.onMouseLeave?.(e);
      }}
      style={{
        borderRadius: "var(--sbk-radius-md)",
        ...getVariantStyle(),
        ...style,
      }}
      className={`sbk-ctrl sbk-focus inline-flex items-center justify-center border font-bold whitespace-nowrap ${
        isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${sizeClass[size]} ${className}`}
      {...rest}
    >
      {loading && <StorySpinner size={12} />}
      {children}
    </button>
  );
}

export type StoryTone =
  | "coral"
  | "cyan"
  | "component"
  | "neutral"
  | "success"
  | "warning"
  | "danger";

export function StoryBadge({
  tone = "neutral",
  className = "",
  children,
}: {
  tone?: StoryTone;
  className?: string;
  children: React.ReactNode;
}) {
  const styles: Record<StoryTone, React.CSSProperties> = {
    coral: {
      backgroundColor: "var(--sbk-primary-soft)",
      color: "var(--sbk-primary-ink-soft)",
      borderColor: "var(--sbk-primary-border)",
    },
    cyan: {
      backgroundColor: "var(--sbk-cyan-soft)",
      color: "var(--sbk-cyan-ink-soft)",
      borderColor: "var(--sbk-cyan-border)",
    },
    component: {
      backgroundColor: "var(--sbk-comp-soft)",
      color: "var(--sbk-comp-ink)",
      borderColor: "var(--sbk-comp-border)",
    },
    neutral: {
      backgroundColor: "var(--sbk-bg-subtle)",
      color: "var(--sbk-ink-secondary)",
      borderColor: "var(--sbk-border)",
    },
    success: {
      backgroundColor: "var(--sbk-success-soft)",
      color: "var(--sbk-success-ink)",
      borderColor: "var(--sbk-success-border)",
    },
    warning: {
      backgroundColor: "var(--sbk-warning-soft)",
      color: "var(--sbk-warning-ink)",
      borderColor: "var(--sbk-warning-border)",
    },
    danger: {
      backgroundColor: "var(--sbk-danger-soft)",
      color: "var(--sbk-danger-ink)",
      borderColor: "var(--sbk-danger-border)",
    },
  };

  return (
    <span
      style={{
        borderRadius: "var(--sbk-radius-pill)",
        ...styles[tone],
      }}
      className={`inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] leading-4 font-bold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export function StoryPane({
  className = "",
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--sbk-bg-surface)",
        borderColor: "var(--sbk-border)",
        borderRadius: "var(--sbk-radius-lg)",
        boxShadow: "var(--sbk-shadow-pane)",
        ...style,
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export interface StoryInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string | null;
}

export function StoryInput({
  label,
  helperText,
  error,
  id,
  className = "",
  style,
  ...rest
}: StoryInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--sbk-ink)" }}
          className="block text-xs font-bold"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        style={{
          backgroundColor: "var(--sbk-bg-surface)",
          color: "var(--sbk-ink)",
          borderColor: error ? "var(--sbk-danger)" : "var(--sbk-border-strong)",
          borderRadius: "var(--sbk-radius-md)",
          ...style,
        }}
        className={`sbk-ctrl sbk-focus h-8.5 w-full min-w-0 border px-3 text-[13px] ${
          error ? "sbk-input-error" : ""
        } ${className}`}
        {...rest}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--sbk-danger-ink)" }}
          className="flex items-center gap-1 text-[11.5px] font-semibold"
        >
          <AlertCircle size={12} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p style={{ color: "var(--sbk-ink-muted)" }} className="text-[11.5px]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export function StorySwitch({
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
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: "var(--sbk-ink)" }} className="text-xs font-bold">
          {label}
        </div>
        {description && (
          <div style={{ color: "var(--sbk-ink-muted)" }} className="text-[11.5px] leading-relaxed">
            {description}
          </div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--sbk-secondary)" : "var(--sbk-border-strong)",
          borderRadius: "var(--sbk-radius-pill)",
        }}
        className="sbk-ctrl sbk-focus relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center border-2 border-transparent"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--sbk-ink-on-secondary)" : "var(--sbk-bg-surface)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
            borderRadius: "var(--sbk-radius-pill)",
          }}
          className="sbk-ctrl pointer-events-none block h-4 w-4"
        />
      </button>
    </div>
  );
}

export function StorySegmented<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
}: {
  value: T;
  onChange: (next: T) => void;
  options: Array<{ value: T; label: string }>;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--sbk-bg-subtle)",
        borderColor: "var(--sbk-border)",
        borderRadius: "var(--sbk-radius-md)",
      }}
      className="inline-flex flex-wrap items-center gap-0.5 border p-0.5"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor: active ? "var(--sbk-bg-surface)" : "transparent",
              color: active ? "var(--sbk-cyan-ink)" : "var(--sbk-ink-muted)",
              borderRadius: "var(--sbk-radius-sm)",
              boxShadow: active ? "var(--sbk-shadow-pane)" : "none",
            }}
            className="sbk-ctrl sbk-focus cursor-pointer px-2.5 py-1 text-xs font-bold whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function StoryAddonTab({
  active,
  label,
  count,
  countTone = "neutral",
  onClick,
}: {
  active: boolean;
  label: string;
  count?: number;
  countTone?: StoryTone;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      style={{
        color: active ? "var(--sbk-cyan-ink)" : "var(--sbk-ink-muted)",
        borderBottomColor: active ? "var(--sbk-cyan-ink)" : "transparent",
      }}
      className="sbk-ctrl sbk-focus inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-bold whitespace-nowrap hover:bg-[var(--sbk-bg-hover)]"
    >
      <span>{label}</span>
      {count !== undefined && (
        <StoryBadge
          tone={active ? "cyan" : countTone}
          className="sbk-tabular px-1.5 py-0 text-[10px]"
        >
          {count}
        </StoryBadge>
      )}
    </button>
  );
}

export function StoryAlert({
  tone = "cyan",
  title,
  children,
}: {
  tone?: "cyan" | "success" | "warning" | "danger";
  title: string;
  children: React.ReactNode;
}) {
  const cfg = {
    cyan: {
      bg: "var(--sbk-cyan-soft)",
      border: "var(--sbk-cyan-border)",
      ink: "var(--sbk-cyan-ink-soft)",
      icon: <Info size={15} className="mt-0.5 shrink-0" />,
    },
    success: {
      bg: "var(--sbk-success-soft)",
      border: "var(--sbk-success-border)",
      ink: "var(--sbk-success-ink)",
      icon: <CheckCircle2 size={15} className="mt-0.5 shrink-0" />,
    },
    warning: {
      bg: "var(--sbk-warning-soft)",
      border: "var(--sbk-warning-border)",
      ink: "var(--sbk-warning-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
    danger: {
      bg: "var(--sbk-danger-soft)",
      border: "var(--sbk-danger-border)",
      ink: "var(--sbk-danger-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        color: cfg.ink,
        borderRadius: "var(--sbk-radius-lg)",
      }}
      className="flex items-start gap-2.5 border px-3.5 py-3 text-xs"
    >
      {cfg.icon}
      <div className="min-w-0 space-y-0.5">
        <div className="font-bold">{title}</div>
        <div className="leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export default function StorybookPrimitivesShowcase({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [stageGrid, setStageGrid] = React.useState(true);
  const [stageLabel, setStageLabel] = React.useState(isZh ? "运行组件故事" : "Run Story");
  const [storyId, setStoryId] = React.useState("ui-button--primary");
  const [activeTab, setActiveTab] = React.useState<"controls" | "actions" | "a11y">("controls");
  const [showSkeleton, setShowSkeleton] = React.useState(false);
  const [motionKey, setMotionKey] = React.useState(0);

  const storyError = !/^[a-z0-9-]+--[a-z0-9-]+$/.test(storyId.trim())
    ? isZh
      ? "Story ID 须符合 component--story 格式（例如 ui-button--primary）。"
      : "Story ID must follow component--story format (e.g. ui-button--primary)."
    : null;

  return (
    <div
      style={{
        backgroundColor: "var(--sbk-bg)",
        color: "var(--sbk-ink)",
        fontFamily: "var(--sbk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Header */}
        <StoryPane className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <StoryBenchMark className="h-8 w-8" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-base font-extrabold tracking-[-0.02em]">
                    {isZh
                      ? "Storybook UI · 双色工坊原语实验室"
                      : "Storybook UI · Workshop Primitives Lab"}
                  </h1>
                  <StoryBadge tone="coral">Coral AA</StoryBadge>
                  <StoryBadge tone="cyan">Cyan Active</StoryBadge>
                </div>
                <p style={{ color: "var(--sbk-ink-muted)" }} className="mt-0.5 text-xs">
                  {isZh
                    ? "亮暗双极珊瑚粉（#C41455 ↔ #FF6B9E）与青蓝色（#026AA7 ↔ #4DC4FF）三栏组件工坊原语。"
                    : "WCAG AA Coral-Pink (#C41455 ↔ #FF6B9E) & Cyan-Blue (#026AA7 ↔ #4DC4FF) workshop primitives."}
                </p>
              </div>
            </div>
            <StoryButton
              variant={stageGrid ? "soft-cyan" : "outline"}
              size="sm"
              onClick={() => setStageGrid((g) => !g)}
            >
              <Grid size={13} />
              <span>
                {stageGrid ? (isZh ? "网格已开启" : "Grid On") : isZh ? "开启网格" : "Grid Off"}
              </span>
            </StoryButton>
          </div>
        </StoryPane>

        {/* 1. Button Matrix & Explorer Tree Kind Badges */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <StoryPane className="space-y-4 p-5 lg:col-span-7">
            <h2 className="text-sm font-bold">
              {isZh
                ? "1. 珊瑚粉 / 青蓝按钮与树节点类型徽章"
                : "1. Dual-Accent Buttons & Tree Badges"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <StoryButton variant="primary" size="sm">
                {isZh ? "珊瑚粉主操作" : "Coral Primary"}
              </StoryButton>
              <StoryButton variant="secondary" size="sm">
                {isZh ? "青蓝次操作" : "Cyan Secondary"}
              </StoryButton>
              <StoryButton variant="soft-coral" size="sm">
                Soft Coral
              </StoryButton>
              <StoryButton variant="soft-cyan" size="sm">
                Soft Cyan
              </StoryButton>
              <StoryButton variant="outline" size="sm">
                Outline
              </StoryButton>
              <StoryButton variant="ghost" size="sm">
                Ghost
              </StoryButton>
              <StoryButton variant="danger" size="sm">
                Danger
              </StoryButton>
              <StoryButton variant="primary" size="sm" loading>
                {isZh ? "构建快照" : "Building"}
              </StoryButton>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <StoryBadge tone="component">
                <Box size={11} />
                <span>Component</span>
              </StoryBadge>
              <StoryBadge tone="cyan">
                <Bookmark size={11} />
                <span>Story</span>
              </StoryBadge>
              <StoryBadge tone="neutral">
                <FileText size={11} />
                <span>Autodocs</span>
              </StoryBadge>
              <StoryBadge tone="success">A11y · 6 Passes</StoryBadge>
              <StoryBadge tone="warning">1 Incomplete</StoryBadge>
              <StoryBadge tone="danger">0 Violations</StoryBadge>
            </div>

            {/* Mini Live Stage Preview */}
            <div
              style={{
                backgroundColor: "var(--sbk-bg-canvas)",
                borderColor: "var(--sbk-border)",
                borderRadius: "var(--sbk-radius-lg)",
                boxShadow: "var(--sbk-shadow-stage)",
              }}
              className={`flex min-h-28 flex-col items-center justify-center gap-2 border p-4 ${
                stageGrid ? "sbk-canvas-grid" : ""
              }`}
            >
              <StoryButton variant="primary" size="md">
                {stageLabel || "Story"}
              </StoryButton>
              <span
                style={{ color: "var(--sbk-ink-muted)", fontFamily: "var(--sbk-font-mono)" }}
                className="text-[11px]"
              >
                {storyId}
              </span>
            </div>
          </StoryPane>

          {/* 2. Controls Input Validation & Switch */}
          <StoryPane className="space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center gap-2">
              <Sliders size={15} style={{ color: "var(--sbk-cyan-ink)" }} />
              <h2 className="text-sm font-bold">
                {isZh ? "2. Controls 参数输入与格式校验" : "2. Controls Arg Input & Validation"}
              </h2>
            </div>

            <StoryInput
              label={isZh ? "舞台按钮文案（args.label）" : "Stage Label (args.label)"}
              value={stageLabel}
              onChange={(e) => setStageLabel(e.target.value)}
            />

            <StoryInput
              label={isZh ? "Story CSF 标识符" : "Story CSF Identifier"}
              value={storyId}
              onChange={(e) => setStoryId(e.target.value)}
              error={storyError}
              helperText={
                isZh
                  ? "格式为 <component>--<story-name>（双连字符分隔）。"
                  : "Format: <component>--<story-name> using double hyphen."
              }
            />

            <StorySwitch
              checked={stageGrid}
              onChange={setStageGrid}
              label={isZh ? "画布点阵标尺（16px Grid）" : "Canvas Dot Grid (16px)"}
              description={
                isZh
                  ? "在隔离预览舞台叠加轻微网格以便核对组件对齐。"
                  : "Overlay a subtle 16px dot ruler inside the isolated stage."
              }
            />
          </StoryPane>
        </div>

        {/* 3. Addon Tabs, Skeleton & Motion */}
        <StoryPane className="overflow-hidden">
          <div
            style={{ borderColor: "var(--sbk-border)" }}
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4"
          >
            <div
              role="tablist"
              aria-label="Addon inspector"
              className="flex flex-wrap items-center"
            >
              <StoryAddonTab
                active={activeTab === "controls"}
                label="Controls"
                count={3}
                onClick={() => setActiveTab("controls")}
              />
              <StoryAddonTab
                active={activeTab === "actions"}
                label="Actions"
                count={2}
                onClick={() => setActiveTab("actions")}
              />
              <StoryAddonTab
                active={activeTab === "a11y"}
                label="A11y"
                count={6}
                countTone="success"
                onClick={() => setActiveTab("a11y")}
              />
            </div>

            <div className="flex items-center gap-1.5 py-1.5">
              <StoryButton variant="outline" size="xs" onClick={() => setShowSkeleton((s) => !s)}>
                {showSkeleton ? (isZh ? "显示插件" : "Show Addon") : isZh ? "骨架屏" : "Skeleton"}
              </StoryButton>
              <StoryButton variant="soft-cyan" size="xs" onClick={() => setMotionKey((k) => k + 1)}>
                <Play size={11} />
                <span>{isZh ? "重播" : "Replay"}</span>
              </StoryButton>
            </div>
          </div>

          <div className="p-4">
            {showSkeleton ? (
              <div className="space-y-2.5">
                <StorySkeleton className="h-4 w-1/3" />
                <StorySkeleton className="h-3.5 w-full" />
                <StorySkeleton className="h-3.5 w-4/5" />
              </div>
            ) : (
              <div key={`${activeTab}-${motionKey}`} className="sbk-addon-in space-y-2.5">
                <StoryAlert
                  tone={activeTab === "a11y" ? "success" : "cyan"}
                  title={
                    activeTab === "controls"
                      ? isZh
                        ? "Controls 插件实时绑定"
                        : "Controls Addon Bound"
                      : activeTab === "actions"
                        ? isZh
                          ? "Actions 事件监听就绪"
                          : "Actions Event Logger Ready"
                        : isZh
                          ? "A11y WCAG 2.1 AA 全部通过"
                          : "A11y WCAG 2.1 AA Passing"
                  }
                >
                  {isZh
                    ? "珊瑚粉主按钮在亮色达 5.87:1（白字）、暗色达 7.36:1（#16060D 深墨字）；青蓝色辅色在亮暗模式均 >= 5.49:1。"
                    : "Coral CTA scores 5.87:1 (Light) & 7.36:1 (Dark w/ #16060D); Secondary Cyan stays >= 5.49:1 in both modes."}
                </StoryAlert>
                <div
                  style={{
                    backgroundColor: "var(--sbk-bg-subtle)",
                    borderRadius: "var(--sbk-radius-md)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles size={13} style={{ color: "var(--sbk-primary-ink)" }} />
                    <code style={{ fontFamily: "var(--sbk-font-mono)" }}>
                      cubic-bezier(0.2, 0.8, 0.2, 1)
                    </code>
                  </span>
                  <span style={{ color: "var(--sbk-ink-muted)" }} className="sbk-tabular font-mono">
                    110ms · 150ms · 180ms
                  </span>
                </div>
              </div>
            )}
          </div>
        </StoryPane>
      </div>
    </div>
  );
}
