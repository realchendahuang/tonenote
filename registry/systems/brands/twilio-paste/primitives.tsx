import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  KeyRound,
  MessageSquare,
  PhoneCall,
  Send,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room RelayPulse API geometric signal relay mark (zero Twilio trademarks).
 */
export function RelayWaveMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="28"
        height="28"
        rx="6"
        fill="var(--pst-primary-soft)"
        stroke="var(--pst-border-strong)"
        strokeWidth="1.2"
      />
      <path
        d="M7 18.5C9.5 11.5 13 9.5 14 9.5C15 9.5 18.5 11.5 21 18.5"
        stroke="var(--pst-primary-ink)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="7" cy="18.5" r="2.2" fill="var(--pst-primary)" />
      <circle cx="14" cy="9.5" r="2.4" fill="var(--pst-crimson)" />
      <circle cx="21" cy="18.5" r="2.2" fill="var(--pst-success)" />
    </svg>
  );
}

export type PstIconSize = "xs" | "sm" | "md" | "lg";

const PST_ICON_SPECS: Record<PstIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.9 },
  sm: { px: 14, stroke: 1.75 },
  md: { px: 16, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function PstIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: PstIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = PST_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function PstSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`pst-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function PstSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--pst-radius-sm)" }}
      className={`pst-skeleton ${className}`}
    />
  );
}

export interface PstButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "destructive" | "success" | "link";
  size?: "sm" | "md";
  loading?: boolean;
}

export function PstButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: PstButtonProps) {
  const sizeClass = size === "sm" ? "h-8 px-3 text-xs gap-1.5" : "h-9 px-3.5 text-xs gap-1.5";
  const variantStyles: Record<NonNullable<PstButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--pst-primary)",
      color: "var(--pst-ink-on-primary)",
      border: "1px solid transparent",
    },
    secondary: {
      backgroundColor: "var(--pst-surface)",
      color: "var(--pst-ink)",
      border: "1px solid var(--pst-border-strong)",
    },
    destructive: {
      backgroundColor: "var(--pst-crimson)",
      color: "var(--pst-ink-on-crimson)",
      border: "1px solid transparent",
    },
    success: {
      backgroundColor: "var(--pst-success)",
      color: "var(--pst-ink-on-success)",
      border: "1px solid transparent",
    },
    link: {
      backgroundColor: "transparent",
      color: "var(--pst-primary-ink)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--pst-radius-sm)",
        ...variantStyles[variant],
        ...style,
      }}
      className={`pst-btn-motion pst-focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${className}`}
      {...props}
    >
      {loading && <PstSpinner size={12} />}
      {children}
    </button>
  );
}

export type PstBadgeTone = "primary" | "success" | "warning" | "crimson" | "neutral";

export function PstBadge({
  tone = "neutral",
  dot = false,
  interactive = false,
  selected = false,
  onClick,
  children,
  className = "",
}: {
  tone?: PstBadgeTone;
  dot?: boolean;
  interactive?: boolean;
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const map: Record<PstBadgeTone, { bg: string; fg: string; dotColor: string; border: string }> = {
    primary: {
      bg: "var(--pst-primary-soft)",
      fg: "var(--pst-primary-ink)",
      dotColor: "var(--pst-primary)",
      border: "var(--pst-primary-soft)",
    },
    success: {
      bg: "var(--pst-success-soft)",
      fg: "var(--pst-success-ink)",
      dotColor: "var(--pst-success)",
      border: "var(--pst-success-soft)",
    },
    warning: {
      bg: "var(--pst-warning-soft)",
      fg: "var(--pst-warning-ink)",
      dotColor: "var(--pst-warning)",
      border: "var(--pst-warning-soft)",
    },
    crimson: {
      bg: "var(--pst-crimson-soft)",
      fg: "var(--pst-crimson-ink)",
      dotColor: "var(--pst-crimson)",
      border: "var(--pst-crimson-soft)",
    },
    neutral: {
      bg: "var(--pst-neutral-soft)",
      fg: "var(--pst-neutral-ink)",
      dotColor: "var(--pst-ink-muted)",
      border: "var(--pst-border)",
    },
  };

  const t = map[tone];
  const baseStyle: React.CSSProperties = {
    backgroundColor: t.bg,
    color: t.fg,
    borderColor: selected ? t.fg : t.border,
    borderRadius: "var(--pst-radius-sm)",
  };

  if (interactive) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selected}
        style={baseStyle}
        className={`pst-btn-motion pst-focus-ring pst-tabular inline-flex shrink-0 cursor-pointer items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold ${className}`}
      >
        {dot && (
          <span
            style={{ backgroundColor: t.dotColor, borderRadius: "var(--pst-radius-pill)" }}
            className="h-1.5 w-1.5 shrink-0"
          />
        )}
        {children}
      </button>
    );
  }

  return (
    <span
      style={baseStyle}
      className={`pst-tabular inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold ${className}`}
    >
      {dot && (
        <span
          style={{ backgroundColor: t.dotColor, borderRadius: "var(--pst-radius-pill)" }}
          className="h-1.5 w-1.5 shrink-0"
        />
      )}
      {children}
    </span>
  );
}

export function PstCard({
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
        backgroundColor: "var(--pst-surface)",
        borderColor: "var(--pst-border)",
        borderRadius: "var(--pst-radius-md)",
        boxShadow: elevated ? "var(--pst-shadow-elevated)" : "var(--pst-shadow-card)",
      }}
      className={`pst-panel-in min-w-0 border ${className}`}
    >
      {(title || right) && (
        <div
          style={{ borderColor: "var(--pst-divider)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title && (
              <h3 className="truncate text-sm font-semibold tracking-[-0.01em]">{title}</h3>
            )}
            {subtitle && (
              <p style={{ color: "var(--pst-ink-muted)" }} className="truncate text-xs">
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

export function PstCallout({
  tone = "primary",
  title,
  children,
  className = "",
}: {
  tone?: "primary" | "success" | "warning" | "crimson";
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const cfgMap = {
    primary: {
      bg: "var(--pst-primary-soft)",
      border: "var(--pst-primary)",
      fg: "var(--pst-primary-ink)",
      Icon: Info,
    },
    success: {
      bg: "var(--pst-success-soft)",
      border: "var(--pst-success)",
      fg: "var(--pst-success-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--pst-warning-soft)",
      border: "var(--pst-warning)",
      fg: "var(--pst-warning-ink)",
      Icon: AlertTriangle,
    },
    crimson: {
      bg: "var(--pst-crimson-soft)",
      border: "var(--pst-crimson)",
      fg: "var(--pst-crimson-ink)",
      Icon: AlertCircle,
    },
  };
  const cfg = cfgMap[tone];
  return (
    <div
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        borderRadius: "var(--pst-radius-sm)",
      }}
      className={`flex items-start gap-2.5 border-l-[3px] px-3.5 py-2.5 ${className}`}
    >
      <span style={{ color: cfg.fg }} className="mt-0.5 shrink-0">
        <PstIcon icon={cfg.Icon} size="md" />
      </span>
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: cfg.fg }} className="text-xs font-semibold">
          {title}
        </div>
        <div style={{ color: "var(--pst-ink-secondary)" }} className="text-xs leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export interface PstFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
  helpText?: string;
  error?: string | null;
  mono?: boolean;
}

export function PstField({
  label,
  required = false,
  helpText,
  error,
  mono = false,
  id,
  className = "",
  ...props
}: PstFieldProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const helpId = `${inputId}-help`;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1">
      <label htmlFor={inputId} className="flex items-center gap-1.5 text-xs font-semibold">
        {required && (
          <span
            aria-hidden="true"
            style={{
              backgroundColor: "var(--pst-crimson)",
              borderRadius: "var(--pst-radius-pill)",
            }}
            className="inline-block h-1.5 w-1.5 shrink-0"
          />
        )}
        <span>{label}</span>
      </label>

      <div
        style={{
          backgroundColor: "var(--pst-surface)",
          borderColor: error ? "var(--pst-border-error)" : "var(--pst-border-strong)",
          borderRadius: "var(--pst-radius-sm)",
        }}
        className={`pst-input-shell flex h-9 items-center border px-3 ${
          error ? "pst-input-error" : ""
        }`}
      >
        <input
          id={inputId}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : helpText ? helpId : undefined}
          style={{
            color: "var(--pst-ink)",
            fontFamily: mono ? "var(--pst-font-mono)" : "var(--pst-font-sans)",
          }}
          className={`w-full min-w-0 bg-transparent text-xs outline-none placeholder:opacity-60 ${className}`}
          {...props}
        />
      </div>

      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--pst-crimson-ink)" }}
          className="flex items-start gap-1.5 text-[11px] font-medium"
        >
          <span className="mt-0.5 shrink-0">
            <PstIcon icon={AlertCircle} size="xs" />
          </span>
          <span>{error}</span>
        </p>
      ) : helpText ? (
        <p id={helpId} style={{ color: "var(--pst-ink-muted)" }} className="text-[11px]">
          {helpText}
        </p>
      ) : null}
    </div>
  );
}

export function PstSwitch({
  checked,
  onChange,
  label,
  helpText,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  helpText?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="pst-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[4px] px-1 py-1 text-left"
    >
      <div className="min-w-0">
        <div className="text-xs font-semibold">{label}</div>
        {helpText && (
          <div style={{ color: "var(--pst-ink-muted)" }} className="text-[11px]">
            {helpText}
          </div>
        )}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--pst-primary)" : "var(--pst-surface-subtle)",
          borderColor: checked ? "var(--pst-primary)" : "var(--pst-border-strong)",
          borderRadius: "var(--pst-radius-pill)",
        }}
        className="pst-btn-motion relative inline-flex h-5 w-9 shrink-0 items-center border p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--pst-ink-on-primary)" : "var(--pst-ink-secondary)",
            borderRadius: "var(--pst-radius-pill)",
            transform: checked ? "translateX(16px)" : "translateX(0)",
          }}
          className="pst-btn-motion h-3.5 w-3.5"
        />
      </span>
    </button>
  );
}

export default function TwilioPastePrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sending, setSending] = React.useState(false);
  const [e164, setE164] = React.useState("+14155550148");
  const [e164Err, setE164Err] = React.useState<string | null>(null);
  const [hmacStrict, setHmacStrict] = React.useState(true);
  const [activeStatuses, setActiveStatuses] = React.useState<string[]>(["Delivered", "Queued"]);

  const toggleStatus = (label: string) => {
    setActiveStatuses((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const handlePhoneChange = (val: string) => {
    setE164(val);
    if (!/^\+[1-9]\d{7,14}$/.test(val.trim())) {
      setE164Err(
        isZh
          ? "发信号码必须符合 E.164 国际格式（以 + 开头且 8–15 位数字）。"
          : "Sender phone must use valid E.164 format (+ followed by 8–15 digits)."
      );
    } else {
      setE164Err(null);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pst-bg)",
        color: "var(--pst-ink)",
        fontFamily: "var(--pst-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <header
          style={{
            backgroundColor: "var(--pst-surface)",
            borderColor: "var(--pst-border)",
            borderRadius: "var(--pst-radius-md)",
            boxShadow: "var(--pst-shadow-card)",
          }}
          className="flex flex-col justify-between gap-3 border px-4 py-3 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <RelayWaveMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-sm font-semibold tracking-[-0.01em]">
                  {isZh
                    ? "Twilio Paste · 无障碍通信原语实验室"
                    : "Twilio Paste · Accessible Comms Primitives Lab"}
                </h1>
                <PstBadge tone="primary">--pst-*</PstBadge>
              </div>
              <p style={{ color: "var(--pst-ink-muted)" }} className="text-xs">
                {isZh
                  ? "暖纸岩灰表面 · 深海蓝墨 · 高对比双环焦点 · 教科书级表单人体工学"
                  : "Warm paper-slate surfaces · deep navy ink · bold dual focus rings · disciplined forms"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <PstBadge tone="success" dot>
              WCAG AA+
            </PstBadge>
            <PstBadge tone="primary">FOCUS RING</PstBadge>
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-12">
          <PstCard
            title={isZh ? "1. 操作主次按钮与投递状态徽章" : "1. Button Hierarchy & Delivery Badges"}
            className="lg:col-span-7"
            bodyClassName="space-y-4 p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <PstButton
                variant="primary"
                loading={sending}
                onClick={() => {
                  setSending(true);
                  window.setTimeout(() => setSending(false), 480);
                }}
              >
                {!sending && <PstIcon icon={Send} size="sm" />}
                {isZh ? "发送测试消息" : "Send Test Message"}
              </PstButton>
              <PstButton variant="secondary">
                <PstIcon icon={Webhook} size="sm" />
                {isZh ? "重放 Webhook" : "Replay Webhook"}
              </PstButton>
              <PstButton variant="success">
                <PstIcon icon={ShieldCheck} size="sm" />
                {isZh ? "验证签名" : "Verify HMAC"}
              </PstButton>
              <PstButton variant="destructive">{isZh ? "吊销密钥" : "Revoke Key"}</PstButton>
              <PstButton variant="link">{isZh ? "查看文档" : "API Docs"}</PstButton>
              <PstButton variant="secondary" disabled>
                {isZh ? "已禁用" : "Disabled"}
              </PstButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--pst-surface-code)",
                borderColor: "var(--pst-border)",
                borderRadius: "var(--pst-radius-sm)",
              }}
              className="space-y-2.5 border p-3"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span style={{ color: "var(--pst-ink-muted)" }} className="font-medium">
                  {isZh
                    ? "可聚焦通信投递状态（按 Tab 测试双环焦点）"
                    : "Focusable Delivery Status Chips (Tab to Test Focus)"}
                </span>
                <span
                  style={{ color: "var(--pst-ink-muted)", fontFamily: "var(--pst-font-mono)" }}
                  className="pst-tabular"
                >
                  {activeStatuses.length} active
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { label: "Delivered", tone: "success" },
                    { label: "Queued", tone: "primary" },
                    { label: "Throttled", tone: "warning" },
                    { label: "Undelivered", tone: "crimson" },
                    { label: "SIP Trunk", tone: "neutral" },
                  ] as const
                ).map((item) => (
                  <PstBadge
                    key={item.label}
                    tone={item.tone}
                    dot
                    interactive
                    selected={activeStatuses.includes(item.label)}
                    onClick={() => toggleStatus(item.label)}
                  >
                    {item.label}
                  </PstBadge>
                ))}
              </div>
            </div>
          </PstCard>

          <PstCard
            title={isZh ? "2. 无障碍表单三联态" : "2. Accessible Form Ergonomics"}
            className="lg:col-span-5"
            bodyClassName="space-y-3.5 p-4"
          >
            <PstField
              label={isZh ? "发信 E.164 号码" : "Sender E.164 Number"}
              required
              mono
              value={e164}
              onChange={(e) => handlePhoneChange(e.target.value)}
              error={e164Err}
              helpText={
                isZh
                  ? "删除 + 号以实时体验 Paste 带图标 role=alert 校验。"
                  : "Remove the + prefix to inspect icon-paired role=alert validation."
              }
            />

            <div style={{ borderColor: "var(--pst-divider)" }} className="border-t pt-2.5">
              <PstSwitch
                checked={hmacStrict}
                onChange={setHmacStrict}
                label={isZh ? "强制 HMAC-SHA256 Webhook 验签" : "Require HMAC-SHA256 Signatures"}
                helpText={
                  isZh
                    ? "所有回调必须携带有效的 X-RelayPulse-Signature 请求头。"
                    : "Reject callbacks missing a verified X-RelayPulse-Signature header."
                }
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <PstSkeleton className="h-5" />
              <PstSkeleton className="h-5" />
              <PstSkeleton className="h-5" />
            </div>
          </PstCard>

          <PstCard
            title={isZh ? "3. 非单一色彩语义 Callout" : "3. Non-Color-Only Semantic Callouts"}
            className="lg:col-span-7"
            bodyClassName="grid gap-2.5 p-4 sm:grid-cols-2"
          >
            <PstCallout
              tone="success"
              title={isZh ? "运营商回执 200 Delivered" : "Carrier Receipt 200 OK"}
            >
              {isZh
                ? "SMS 消息 SM98f2a41c 在 310ms 内送达目标终端。"
                : "Message SM98f2a41c delivered to handset in 310ms."}
            </PstCallout>
            <PstCallout
              tone="warning"
              title={isZh ? "触发速率限流 (HTTP 429)" : "Rate Ceiling Hit (429)"}
            >
              {isZh
                ? "当前发信池达到 120 MPS 上限，已自动启用指数退避队列。"
                : "Sender pool hit 120 MPS limit; exponential backoff queue active."}
            </PstCallout>
            <PstCallout
              tone="crimson"
              title={isZh ? "错误码 30008：未知投递失败" : "Error 30008: Undelivered"}
            >
              {isZh
                ? "目标号码拒绝短码路由，请切换至已备案长号池重试。"
                : "Destination carrier rejected short code; route via registered long code."}
            </PstCallout>
            <PstCallout
              tone="primary"
              title={isZh ? "密钥双轨轮换窗口已开启" : "Dual-Key Rotation Window"}
            >
              {isZh
                ? "旧签名密钥将在 24 小时内保持兼容验证，支持零停机切换。"
                : "Previous signing secret remains accepted for 24h during zero-downtime rollover."}
            </PstCallout>
          </PstCard>

          <PstCard
            title={isZh ? "4. 通信通道图标刻度" : "4. Comms Channel Icon Scale"}
            className="lg:col-span-5"
            bodyClassName="space-y-3 p-4"
          >
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: "SMS Relay", icon: MessageSquare, code: "120 MPS" },
                { name: "Voice SIP", icon: PhoneCall, code: "TLS/SRTP" },
                { name: "Webhooks", icon: Webhook, code: "HMAC-256" },
                { name: "API Keys", icon: KeyRound, code: "SCOPED" },
              ].map((c) => (
                <div
                  key={c.name}
                  style={{
                    backgroundColor: "var(--pst-surface-code)",
                    borderColor: "var(--pst-border)",
                    borderRadius: "var(--pst-radius-sm)",
                  }}
                  className="flex items-center gap-2 border p-2.5"
                >
                  <span
                    style={{
                      backgroundColor: "var(--pst-primary-soft)",
                      color: "var(--pst-primary-ink)",
                      borderRadius: "var(--pst-radius-sm)",
                    }}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
                  >
                    <PstIcon icon={c.icon} size="sm" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold">{c.name}</div>
                    <div
                      style={{ color: "var(--pst-ink-muted)", fontFamily: "var(--pst-font-mono)" }}
                      className="text-[10px]"
                    >
                      {c.code}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                backgroundColor: "var(--pst-surface-subtle)",
                borderColor: "var(--pst-border)",
                borderRadius: "var(--pst-radius-sm)",
                color: "var(--pst-ink-muted)",
                fontFamily: "var(--pst-font-mono)",
              }}
              className="flex items-center justify-between border px-3 py-1.5 text-[10px]"
            >
              <span>PAPER-SLATE #F4F4F6</span>
              <span>FOCUS 2PX+2PX</span>
            </div>
          </PstCard>
        </div>
      </div>
    </div>
  );
}
