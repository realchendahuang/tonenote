import {
  AlertCircle,
  Check,
  ChevronRight,
  Layers,
  Play,
  RotateCcw,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room BambooTalk twin-leaf speech SVG mark (zero WeChat / Weixin trademarks).
 */
export function BambooChatMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--wui-brand-signature)" />
      <rect x="7" y="9" width="13" height="10" rx="3" fill="var(--wui-ink-on-signature)" />
      <rect
        x="14"
        y="14"
        width="11"
        height="9"
        rx="2.5"
        fill="var(--wui-brand-signature)"
        stroke="var(--wui-ink-on-signature)"
        strokeWidth="2"
      />
      <circle cx="11.5" cy="14" r="1.2" fill="var(--wui-brand-signature)" />
      <circle cx="15.5" cy="14" r="1.2" fill="var(--wui-brand-signature)" />
    </svg>
  );
}

export function WuiSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`wui-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function WuiSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--wui-radius-xs)" }}
      className={`wui-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type WuiButtonVariant = "primary" | "default" | "warn" | "ghost";
export type WuiButtonSize = "sm" | "md" | "lg";

export function WuiButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: WuiButtonVariant;
  size?: WuiButtonSize;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<WuiButtonSize, string> = {
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-10 px-4 text-sm gap-2",
    lg: "h-11 px-5 text-sm gap-2",
  };

  const styles: Record<WuiButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--wui-brand)",
      color: "var(--wui-ink-on-brand)",
      borderColor: "transparent",
    },
    default: {
      backgroundColor: "var(--wui-bg-active)",
      color: "var(--wui-ink)",
      borderColor: "var(--wui-hairline)",
    },
    warn: {
      backgroundColor: "var(--wui-warn)",
      color: "var(--wui-ink-on-warn)",
      borderColor: "transparent",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--wui-brand-ink)",
      borderColor: "transparent",
    },
  };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...styles[variant],
        borderRadius: "var(--wui-radius-md)",
        fontFamily: "var(--wui-font-sans)",
      }}
      className={`wui-ctrl wui-focus inline-flex items-center justify-center border font-semibold whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:opacity-90 active:opacity-80"} ${className}`}
      {...rest}
    >
      {loading ? <WuiSpinner size={13} /> : null}
      {children}
    </button>
  );
}

export function WuiBadge({
  tone = "brand",
  children,
}: {
  tone?: "brand" | "signature" | "warn" | "orange" | "neutral";
  children: React.ReactNode;
}) {
  const map = {
    brand: { bg: "var(--wui-brand-soft)", ink: "var(--wui-brand-ink-soft)" },
    signature: { bg: "var(--wui-brand-signature)", ink: "var(--wui-ink-on-signature)" },
    warn: { bg: "var(--wui-warn-soft)", ink: "var(--wui-warn-ink)" },
    orange: { bg: "var(--wui-orange-soft)", ink: "var(--wui-orange-ink)" },
    neutral: { bg: "var(--wui-bg-active)", ink: "var(--wui-ink-secondary)" },
  }[tone];
  return (
    <span
      style={{
        backgroundColor: map.bg,
        color: map.ink,
        borderRadius: "var(--wui-radius-xs)",
      }}
      className="inline-flex items-center px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      {children}
    </span>
  );
}

export function WuiCellGroup({
  title,
  footer,
  className = "",
  children,
}: {
  title?: string;
  footer?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {title ? (
        <div className="px-3 text-xs font-medium text-[var(--wui-ink-muted)]">{title}</div>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--wui-bg-surface)",
          borderColor: "var(--wui-hairline)",
          borderRadius: "var(--wui-radius-md)",
        }}
        className="divide-y divide-[var(--wui-hairline)] overflow-hidden border"
      >
        {children}
      </div>
      {footer ? <div className="px-3 text-xs text-[var(--wui-ink-muted)]">{footer}</div> : null}
    </div>
  );
}

export function WuiCell({
  title,
  subtitle,
  value,
  leading,
  trailing,
  showArrow = false,
  onClick,
}: {
  title: string;
  subtitle?: string;
  value?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  showArrow?: boolean;
  onClick?: () => void;
}) {
  const inner = (
    <div className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left">
      <div className="flex min-w-0 items-center gap-3">
        {leading ? <div className="shrink-0">{leading}</div> : null}
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-[var(--wui-ink)]">{title}</div>
          {subtitle ? (
            <div className="mt-0.5 truncate text-xs text-[var(--wui-ink-muted)]">{subtitle}</div>
          ) : null}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {value ? <span className="text-xs text-[var(--wui-ink-muted)]">{value}</span> : null}
        {trailing}
        {showArrow ? (
          <ChevronRight size={15} style={{ color: "var(--wui-ink-muted)" }} className="shrink-0" />
        ) : null}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="wui-ctrl wui-focus block w-full cursor-pointer hover:bg-[var(--wui-bg-active)]"
      >
        {inner}
      </button>
    );
  }
  return inner;
}

export function WuiSwitch({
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
      aria-label={ariaLabel}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--wui-brand-signature)" : "var(--wui-bg-active)",
        borderColor: checked ? "var(--wui-brand-signature)" : "var(--wui-border-strong)",
        borderRadius: "var(--wui-radius-pill)",
      }}
      className={`wui-ctrl wui-focus relative inline-flex h-6 w-11 shrink-0 items-center border p-0.5 ${
        disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"
      }`}
    >
      <span
        style={{
          backgroundColor: "var(--wui-bg-surface)",
          borderRadius: "var(--wui-radius-pill)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
        }}
        className="wui-ctrl flex h-5 w-5 items-center justify-center shadow-xs"
      >
        {checked ? (
          <Check size={10} strokeWidth={3} style={{ color: "var(--wui-brand-ink)" }} />
        ) : null}
      </span>
    </button>
  );
}

export function WuiTopTips({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      style={{
        backgroundColor: "var(--wui-warn)",
        color: "var(--wui-ink-on-warn)",
        borderRadius: "var(--wui-radius-sm)",
      }}
      className="wui-bubble-in flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold"
    >
      <AlertCircle size={14} className="shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export interface WuiSheetAction {
  id: string;
  label: string;
  destructive?: boolean;
  onSelect: () => void;
}

export function WuiActionSheet({
  open,
  title,
  actions,
  cancelLabel,
  onClose,
}: {
  open: boolean;
  title?: string;
  actions: WuiSheetAction[];
  cancelLabel: string;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div
      style={{
        backgroundColor: "var(--wui-bg-elevated)",
        borderColor: "var(--wui-hairline)",
        borderTopLeftRadius: "var(--wui-radius-lg)",
        borderTopRightRadius: "var(--wui-radius-lg)",
        boxShadow: "var(--wui-shadow-sheet)",
      }}
      className="wui-sheet-up overflow-hidden border"
    >
      {title ? (
        <div
          style={{
            backgroundColor: "var(--wui-bg-surface)",
            borderColor: "var(--wui-hairline)",
          }}
          className="border-b px-4 py-3 text-center text-xs font-medium text-[var(--wui-ink-muted)]"
        >
          {title}
        </div>
      ) : null}
      <div
        style={{ backgroundColor: "var(--wui-bg-surface)" }}
        className="divide-y divide-[var(--wui-hairline)]"
      >
        {actions.map((act) => (
          <button
            key={act.id}
            type="button"
            onClick={() => {
              act.onSelect();
              onClose();
            }}
            style={{
              color: act.destructive ? "var(--wui-warn-ink)" : "var(--wui-ink)",
            }}
            className="wui-ctrl wui-focus block w-full cursor-pointer py-3.5 text-center text-sm font-medium hover:bg-[var(--wui-bg-active)]"
          >
            {act.label}
          </button>
        ))}
      </div>
      <div className="pt-2">
        <button
          type="button"
          onClick={onClose}
          style={{
            backgroundColor: "var(--wui-bg-surface)",
            color: "var(--wui-ink)",
          }}
          className="wui-ctrl wui-focus block w-full cursor-pointer py-3.5 text-center text-sm font-semibold hover:bg-[var(--wui-bg-active)]"
        >
          {cancelLabel}
        </button>
      </div>
    </div>
  );
}

export default function WuiPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [loading, setLoading] = React.useState(false);
  const [dnd, setDnd] = React.useState(true);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [sheetStatus, setSheetStatus] = React.useState<string>("");
  const [showTips, setShowTips] = React.useState(false);
  const [motionActive, setMotionActive] = React.useState(false);
  const [motionKey, setMotionKey] = React.useState(0);

  const runAction = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 850);
  };

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--wui-bg-canvas)",
        color: "var(--wui-ink)",
        fontFamily: "var(--wui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--wui-bg-elevated)",
          borderColor: "var(--wui-hairline)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BambooChatMark className="h-7 w-7" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "WeUI 移动超级应用 · 原语实验室" : "WeChat WeUI · Primitives Lab"}
              </h1>
              <p className="text-xs text-[var(--wui-ink-muted)]">
                {isZh
                  ? "#07C160 翠绿 AA 校准 · #EDEDED/#111111 细线分组单元 · ActionSheet"
                  : "#07C160 AA-calibrated emerald · #EDEDED/#111111 hairline cells · ActionSheet"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <WuiBadge tone="signature">#07C160 · AAA Ink</WuiBadge>
            <WuiBadge tone="brand">TN-BRAND-116</WuiBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
        <WuiTopTips
          message={
            showTips
              ? isZh
                ? "WeUI TopTips：网络验证异常，请检查手机号格式后重试。"
                : "WeUI TopTips: Verification failed. Check phone format and retry."
              : null
          }
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1. WCAG AA Emerald Calibration & Buttons */}
          <div className="space-y-4 lg:col-span-6">
            <WuiCellGroup
              title={
                isZh
                  ? "1. #07C160 翠绿双极对比度实证与按钮"
                  : "1. #07C160 AA Contrast Proof & Buttons"
              }
            >
              <div className="space-y-4 p-4">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div
                    style={{
                      backgroundColor: "var(--wui-brand-signature)",
                      color: "var(--wui-ink-on-signature)",
                      borderRadius: "var(--wui-radius-md)",
                    }}
                    className="p-3"
                  >
                    <div className="inline-flex items-center gap-1 text-xs font-bold">
                      <ShieldCheck size={13} />
                      <span>#07C160 + Dark Ink</span>
                    </div>
                    <div className="mt-1 text-[11px] font-medium">
                      {isZh ? "标志色配深墨 6.81:1 / 7.15:1" : "6.81:1 Light / 7.15:1 Dark"}
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--wui-brand)",
                      color: "var(--wui-ink-on-brand)",
                      borderRadius: "var(--wui-radius-md)",
                    }}
                    className="p-3"
                  >
                    <div className="text-xs font-bold">
                      {isZh ? "主按钮 --wui-brand" : "Primary --wui-brand"}
                    </div>
                    <div className="mt-1 text-[11px] font-medium">
                      {isZh ? "亮色 #057A3D 白字 5.44:1 AA" : "Light #057A3D 5.44:1 AA"}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <WuiButton variant="primary" size="md" loading={loading} onClick={runAction}>
                    {loading ? (isZh ? "提交中…" : "Submitting...") : isZh ? "确认提交" : "Primary"}
                  </WuiButton>
                  <WuiButton variant="default" size="md" onClick={() => setShowTips((s) => !s)}>
                    {showTips
                      ? isZh
                        ? "关闭 TopTips"
                        : "Hide TopTips"
                      : isZh
                        ? "演示 TopTips"
                        : "Show TopTips"}
                  </WuiButton>
                  <WuiButton variant="warn" size="md">
                    {isZh ? "危险操作" : "Warn"}
                  </WuiButton>
                  <WuiButton variant="primary" size="md" disabled>
                    {isZh ? "禁用" : "Disabled"}
                  </WuiButton>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-[var(--wui-hairline)] pt-3">
                  <WuiBadge tone="signature">{isZh ? "翠绿标志" : "Emerald"}</WuiBadge>
                  <WuiBadge tone="brand">{isZh ? "已认证" : "Verified"}</WuiBadge>
                  <WuiBadge tone="orange">{isZh ? "待签收" : "Pending"}</WuiBadge>
                  <WuiBadge tone="warn">{isZh ? "3 条未读" : "3 Unread"}</WuiBadge>
                  <WuiBadge tone="neutral">{isZh ? "微应用" : "Mini-App"}</WuiBadge>
                </div>
              </div>
            </WuiCellGroup>
          </div>

          {/* 2. Hairline Grouped Cells, ActionSheet & Motion */}
          <div className="space-y-4 lg:col-span-6">
            <WuiCellGroup
              title={
                isZh
                  ? "2. 细线分组单元格与底部 ActionSheet"
                  : "2. Hairline Grouped Cells & ActionSheet"
              }
              footer={
                sheetStatus ||
                (isZh
                  ? "点击下方单元格可弹出 12px 圆角底部菜单"
                  : "Tap row below to open bottom ActionSheet")
              }
            >
              <WuiCell
                title={isZh ? "消息免打扰" : "Do Not Disturb"}
                subtitle={isZh ? "夜间静音推送，保留红点计数" : "Mute push alerts overnight"}
                leading={<Sliders size={16} style={{ color: "var(--wui-brand-ink)" }} />}
                trailing={
                  <WuiSwitch
                    checked={dnd}
                    onChange={setDnd}
                    ariaLabel={isZh ? "消息免打扰" : "Do Not Disturb"}
                  />
                }
              />
              <WuiCell
                title={isZh ? "唤起底部 ActionSheet 菜单" : "Open Bottom ActionSheet"}
                value={sheetOpen ? (isZh ? "已展开" : "Open") : isZh ? "点击演示" : "Tap to test"}
                leading={<Layers size={16} style={{ color: "var(--wui-link)" }} />}
                showArrow
                onClick={() => setSheetOpen(true)}
              />
            </WuiCellGroup>

            <WuiActionSheet
              open={sheetOpen}
              title={isZh ? "选择该会话的快捷处理方式" : "Select a quick conversation action"}
              cancelLabel={isZh ? "取消" : "Cancel"}
              onClose={() => setSheetOpen(false)}
              actions={[
                {
                  id: "pin",
                  label: isZh ? "置顶聊天" : "Pin Conversation",
                  onSelect: () => setSheetStatus(isZh ? "已置顶该会话" : "Conversation pinned"),
                },
                {
                  id: "mute",
                  label: isZh ? "标记为未读" : "Mark as Unread",
                  onSelect: () => setSheetStatus(isZh ? "已标记为未读" : "Marked as unread"),
                },
                {
                  id: "del",
                  label: isZh ? "清空聊天记录" : "Clear Chat History",
                  destructive: true,
                  onSelect: () =>
                    setSheetStatus(isZh ? "已触发清空确认" : "Clear action triggered"),
                },
              ]}
            />

            {/* Skeletons & Motion Track */}
            <WuiCellGroup
              title={
                isZh ? "3. 列表骨架屏与 220ms 弹层动效" : "3. Cell Skeleton & 220ms Sheet Motion"
              }
            >
              <div className="space-y-3 p-4">
                <div className="flex items-center gap-3">
                  <WuiSkeleton className="h-9 w-9 shrink-0" />
                  <div className="flex-1 space-y-1.5">
                    <WuiSkeleton className="h-3.5 w-2/5" />
                    <WuiSkeleton className="h-3 w-4/5" />
                  </div>
                </div>

                <div className="space-y-2 border-t border-[var(--wui-hairline)] pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--wui-ink-muted)]">
                      {isZh
                        ? "移动上滑曲线 (cubic-bezier(0.22, 1, 0.36, 1))"
                        : "Sheet curve (0.22, 1, 0.36, 1)"}
                    </span>
                    <WuiButton variant="ghost" size="sm" onClick={replayMotion}>
                      {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
                      <span>{isZh ? "重放" : "Replay"}</span>
                    </WuiButton>
                  </div>
                  {[
                    { label: isZh ? "单元格按压 · 100ms" : "Cell tap · 100ms", ms: 100 },
                    { label: isZh ? "气泡进场 · 160ms" : "Bubble entry · 160ms", ms: 160 },
                    {
                      label: isZh ? "底部 ActionSheet · 220ms" : "ActionSheet slide · 220ms",
                      ms: 220,
                    },
                  ].map((t) => (
                    <div key={`${t.ms}-${motionKey}`} className="space-y-1">
                      <div className="flex justify-between text-xs text-[var(--wui-ink-secondary)]">
                        <span>{t.label}</span>
                        <span
                          style={{ fontFamily: "var(--wui-font-mono)" }}
                          className="wui-tabular"
                        >
                          {t.ms}ms
                        </span>
                      </div>
                      <div
                        style={{
                          backgroundColor: "var(--wui-bg-active)",
                          borderRadius: "var(--wui-radius-pill)",
                        }}
                        className="h-2 w-full overflow-hidden p-0.5"
                      >
                        <div
                          style={{
                            backgroundColor: "var(--wui-brand-signature)",
                            borderRadius: "var(--wui-radius-pill)",
                            width: motionActive ? "100%" : "14%",
                            transition: `width ${t.ms * 2.2}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                          }}
                          className="h-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </WuiCellGroup>
          </div>
        </div>
      </main>
    </div>
  );
}
