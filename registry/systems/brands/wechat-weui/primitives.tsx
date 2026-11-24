import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Layers,
  MessageCircle,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Sliders,
  User,
  Users,
  X,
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

export function WuiSearchBar({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--wui-bg-surface)",
        borderColor: "var(--wui-hairline)",
        borderRadius: "var(--wui-radius-sm)",
      }}
      className="wui-ctrl wui-focus flex items-center gap-2 border px-3 py-2"
    >
      <Search size={15} style={{ color: "var(--wui-ink-muted)" }} className="shrink-0" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{ color: "var(--wui-ink)" }}
        className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--wui-ink-muted)]"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          style={{ color: "var(--wui-ink-muted)" }}
          className="cursor-pointer p-0.5"
        >
          <X size={14} />
        </button>
      ) : null}
    </div>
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

export function WuiToast({ message, onClose }: { message: string | null; onClose?: () => void }) {
  if (!message) return null;
  return (
    <div
      role="status"
      style={{
        backgroundColor: "var(--wui-bg-elevated)",
        borderColor: "var(--wui-brand-border)",
        color: "var(--wui-ink)",
        borderRadius: "var(--wui-radius-md)",
      }}
      className="wui-bubble-in flex items-center justify-between gap-2.5 border px-3.5 py-2.5 text-xs font-medium"
    >
      <span className="flex items-center gap-2">
        <CheckCircle2 size={15} style={{ color: "var(--wui-brand-ink)" }} className="shrink-0" />
        <span>{message}</span>
      </span>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          style={{ color: "var(--wui-ink-muted)" }}
          className="cursor-pointer text-xs font-semibold"
        >
          <X size={13} />
        </button>
      ) : null}
    </div>
  );
}

/**
 * Classic WeUI 12px centered modal dialog with hairline split footer actions.
 */
export function WuiDialog({
  open,
  title,
  body,
  cancelLabel,
  confirmLabel,
  destructive = false,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  body: string;
  cancelLabel: string;
  confirmLabel: string;
  destructive?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        backgroundColor: "var(--wui-bg-surface)",
        borderColor: "var(--wui-hairline)",
        borderRadius: "var(--wui-radius-lg)",
        boxShadow: "var(--wui-shadow-sheet)",
      }}
      className="wui-bubble-in mx-auto w-full max-w-sm overflow-hidden border"
    >
      <div className="space-y-2 px-5 pt-5 pb-4 text-center">
        <div className="text-sm font-bold text-[var(--wui-ink)]">{title}</div>
        <p className="text-xs leading-relaxed text-[var(--wui-ink-secondary)]">{body}</p>
      </div>
      <div
        style={{ borderColor: "var(--wui-hairline)" }}
        className="grid grid-cols-2 divide-x divide-[var(--wui-hairline)] border-t"
      >
        <button
          type="button"
          onClick={onCancel}
          className="wui-ctrl wui-focus cursor-pointer py-3 text-sm font-medium text-[var(--wui-ink-secondary)] hover:bg-[var(--wui-bg-active)]"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          style={{ color: destructive ? "var(--wui-warn-ink)" : "var(--wui-link)" }}
          className="wui-ctrl wui-focus cursor-pointer py-3 text-sm font-bold hover:bg-[var(--wui-bg-active)]"
        >
          {confirmLabel}
        </button>
      </div>
    </div>
  );
}

export type WuiTabId = "chats" | "contacts" | "discover" | "me";

/**
 * Signature WeChat 4-item Bottom TabBar.
 */
export function WuiTabBar({
  locale = "zh",
  activeTab,
  onChange,
  unreadChats = 3,
}: {
  locale?: "zh" | "en";
  activeTab: WuiTabId;
  onChange: (next: WuiTabId) => void;
  unreadChats?: number;
}) {
  const isZh = locale === "zh";
  const tabs: Array<{
    id: WuiTabId;
    label: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
    badge?: number | "dot";
  }> = [
    {
      id: "chats",
      label: isZh ? "消息" : "Chats",
      icon: MessageCircle,
      badge: unreadChats || undefined,
    },
    { id: "contacts", label: isZh ? "通讯录" : "Contacts", icon: Users },
    { id: "discover", label: isZh ? "发现" : "Discover", icon: Compass, badge: "dot" },
    { id: "me", label: isZh ? "我" : "Me", icon: User },
  ];

  return (
    <nav
      aria-label="Super-App navigation"
      style={{
        backgroundColor: "var(--wui-bg-elevated)",
        borderColor: "var(--wui-hairline)",
        borderRadius: "var(--wui-radius-md)",
      }}
      className="grid grid-cols-4 border py-1.5"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            style={{
              color: active ? "var(--wui-brand-ink)" : "var(--wui-ink-muted)",
            }}
            className="wui-ctrl wui-focus relative flex cursor-pointer flex-col items-center gap-0.5 py-1 text-[11px] font-semibold"
          >
            <span className="relative inline-flex">
              <Icon size={18} strokeWidth={active ? 2.2 : 1.75} />
              {tab.badge === "dot" ? (
                <span
                  style={{ backgroundColor: "var(--wui-warn)" }}
                  className="absolute -top-0.5 -right-1 h-2 w-2 rounded-full"
                />
              ) : typeof tab.badge === "number" && tab.badge > 0 ? (
                <span
                  style={{
                    backgroundColor: "var(--wui-warn)",
                    color: "var(--wui-ink-on-warn)",
                  }}
                  className="wui-tabular absolute -top-1 -right-2.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold"
                >
                  {tab.badge}
                </span>
              ) : null}
            </span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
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
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);
  const [showTips, setShowTips] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<WuiTabId>("chats");
  const [motionActive, setMotionActive] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);

  const runAction = () => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setToastMsg(isZh ? "操作已完成" : "Action completed");
    }, 680);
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
      className="min-h-full w-full overflow-x-hidden pb-8"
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
                {isZh ? "WeChat WeUI · 移动组件原语库" : "WeChat WeUI · Mobile Primitives"}
              </h1>
              <p className="text-xs text-[var(--wui-ink-muted)]">
                {isZh
                  ? "翠绿 #07C160 主色 · 细线分组列表 · 对话框 · ActionSheet · 底部导航栏"
                  : "#07C160 Emerald · Hairline Grouped Cells · Dialog · ActionSheet · TabBar"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <WuiBadge tone="signature">#07C160</WuiBadge>
            <WuiBadge tone="brand">#EDEDED / #111111</WuiBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-5 sm:px-6">
        <WuiTopTips
          message={
            showTips
              ? isZh
                ? "网络验证异常，请核对手机号格式后重试。"
                : "Verification failed. Check your mobile number format and retry."
              : null
          }
        />
        <WuiToast message={toastMsg} onClose={() => setToastMsg(null)} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1. Emerald Tokens, Buttons & Dialog */}
          <div className="space-y-4 lg:col-span-6">
            <WuiCellGroup title={isZh ? "1. 翠绿核心色阶与按钮家族" : "1. Emerald Scale & Buttons"}>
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
                      <span>#07C160 Signature</span>
                    </div>
                    <div className="mt-1 text-[11px] font-medium">
                      {isZh ? "徽标、开关与激活态主绿" : "Switches, active tabs & marks"}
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
                      {isZh ? "主操作按钮填充" : "Primary CTA Surface"}
                    </div>
                    <div className="mt-1 text-[11px] font-medium">
                      {isZh ? "翠绿主按钮与浅底次级操作" : "Primary green & secondary actions"}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <WuiButton variant="primary" size="md" loading={loading} onClick={runAction}>
                    {loading ? (isZh ? "提交中…" : "Submitting…") : isZh ? "确认提交" : "Primary"}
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
                  <WuiButton variant="warn" size="md" onClick={() => setDialogOpen(true)}>
                    {isZh ? "弹出对话框" : "Open Dialog"}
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

            <WuiDialog
              open={dialogOpen}
              title={isZh ? "清空本地缓存？" : "Clear Local Cache?"}
              body={
                isZh
                  ? "清理临时图片与微应用缓存不会影响已保存的聊天记录和联系人。"
                  : "Clearing cached media and mini-app bundles preserves all chat history and contacts."
              }
              cancelLabel={isZh ? "取消" : "Cancel"}
              confirmLabel={isZh ? "确认清理" : "Clear Now"}
              destructive
              onCancel={() => setDialogOpen(false)}
              onConfirm={() => {
                setDialogOpen(false);
                setToastMsg(isZh ? "已释放 184 MB 本地缓存" : "Freed 184 MB of local cache");
              }}
            />

            <WuiCellGroup title={isZh ? "底部四栏 TabBar" : "Bottom 4-Item TabBar"}>
              <div className="p-3">
                <WuiTabBar locale={locale} activeTab={activeTab} onChange={setActiveTab} />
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
                  onSelect: () => setToastMsg(isZh ? "已置顶该会话" : "Conversation pinned"),
                },
                {
                  id: "mute",
                  label: isZh ? "标记为未读" : "Mark as Unread",
                  onSelect: () => setToastMsg(isZh ? "已标记为未读" : "Marked as unread"),
                },
                {
                  id: "del",
                  label: isZh ? "清空聊天记录" : "Clear Chat History",
                  destructive: true,
                  onSelect: () => setToastMsg(isZh ? "已清空该会话记录" : "Chat history cleared"),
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
