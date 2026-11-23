import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Headphones,
  Inbox,
  Lock,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import * as React from "react";

export type ZgdLocale = "zh" | "en";

/**
 * Clean-room abstract geometric leaf-canopy mark for HearthLine Support.
 * Zero Zendesk trademarks or geometric Z logos.
 */
export function CanopyLeafMark({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}>
      <svg
        width={compact ? 24 : 26}
        height={compact ? 24 : 26}
        viewBox="0 0 26 26"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="24"
          height="24"
          rx="6"
          fill="var(--zgd-kale-hover)"
          stroke="var(--zgd-kale-border)"
          strokeWidth="1.5"
        />
        <path
          d="M7.5 17.5C7.5 11.8 11.8 7.5 18.5 7.5C18.5 14.2 14.2 17.5 7.5 17.5Z"
          fill="var(--zgd-kale-ink)"
        />
        <path
          d="M8.5 16.5L15.5 10.5"
          stroke="var(--zgd-kale)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span
            style={{ color: "var(--zgd-kale-ink)" }}
            className="text-sm font-bold tracking-[-0.015em]"
          >
            HearthLine
          </span>
          <span
            style={{ color: "var(--zgd-kale-muted)", fontFamily: "var(--zgd-font-mono)" }}
            className="mt-0.5 text-[10px] font-medium tracking-[0.06em] uppercase"
          >
            SUPPORT DESK
          </span>
        </span>
      ) : null}
    </span>
  );
}

export type ZgdIconSize = "xs" | "sm" | "md" | "lg";

const ZGD_ICON_SPECS: Record<ZgdIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.75 },
  sm: { px: 16, stroke: 1.65 },
  md: { px: 18, stroke: 1.65 },
  lg: { px: 22, stroke: 1.6 },
};

export function ZgdIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: ZgdIconSize;
  className?: string;
}) {
  const spec = ZGD_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={spec.stroke}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    />
  );
}

export function ZgdDotsLoader({ label = "Loading" }: { label?: string }) {
  return (
    <span role="status" aria-label={label} className="inline-flex items-center gap-1">
      <span
        style={{ backgroundColor: "currentColor", animationDelay: "0ms" }}
        className="zgd-dot h-1.5 w-1.5 rounded-full"
      />
      <span
        style={{ backgroundColor: "currentColor", animationDelay: "180ms" }}
        className="zgd-dot h-1.5 w-1.5 rounded-full"
      />
      <span
        style={{ backgroundColor: "currentColor", animationDelay: "360ms" }}
        className="zgd-dot h-1.5 w-1.5 rounded-full"
      />
    </span>
  );
}

export function ZgdSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`zgd-skeleton ${className}`} />;
}

export type ZgdButtonVariant = "primary" | "kale" | "default" | "basic" | "danger";

export interface ZgdButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ZgdButtonVariant;
  size?: "sm" | "md";
  loading?: boolean;
}

export function ZgdButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: ZgdButtonProps) {
  const variantClass: Record<ZgdButtonVariant, string> = {
    primary: "zgd-btn-primary",
    kale: "zgd-btn-kale",
    default: "zgd-btn-default",
    basic: "zgd-btn-basic",
    danger: "zgd-btn-danger",
  };
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`zgd-btn inline-flex items-center justify-center gap-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${variantClass[variant]} ${sizeClass} ${className}`}
      {...rest}
    >
      {loading ? <ZgdDotsLoader label="Loading" /> : null}
      {children}
    </button>
  );
}

export type ZgdTicketState = "new" | "open" | "pending" | "solved";

const ZGD_STATUS_STYLES: Record<
  ZgdTicketState,
  { bg: string; fg: string; border: string; zh: string; en: string }
> = {
  new: {
    bg: "var(--zgd-new-soft)",
    fg: "var(--zgd-new-ink)",
    border: "var(--zgd-new)",
    zh: "新工单",
    en: "New",
  },
  open: {
    bg: "var(--zgd-open-soft)",
    fg: "var(--zgd-open-ink)",
    border: "var(--zgd-open)",
    zh: "处理中",
    en: "Open",
  },
  pending: {
    bg: "var(--zgd-pending-soft)",
    fg: "var(--zgd-pending-ink)",
    border: "var(--zgd-pending)",
    zh: "待客户回复",
    en: "Pending",
  },
  solved: {
    bg: "var(--zgd-solved-soft)",
    fg: "var(--zgd-solved-ink)",
    border: "var(--zgd-solved)",
    zh: "已解决",
    en: "Solved",
  },
};

export function ZgdTicketStatus({
  status,
  locale = "zh",
}: {
  status: ZgdTicketState;
  locale?: ZgdLocale;
}) {
  const s = ZGD_STATUS_STYLES[status];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--zgd-radius-sm)",
      }}
      className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-bold"
    >
      <span style={{ backgroundColor: s.border }} className="h-1.5 w-1.5 rounded-full" />
      <span>{locale === "zh" ? s.zh : s.en}</span>
    </span>
  );
}

export function ZgdWell({
  title,
  tone = "warm",
  children,
  className = "",
}: {
  title?: string;
  tone?: "warm" | "note";
  children: React.ReactNode;
  className?: string;
}) {
  const isNote = tone === "note";
  return (
    <div
      style={{
        backgroundColor: isNote ? "var(--zgd-note-bg)" : "var(--zgd-surface-warm)",
        borderColor: isNote ? "var(--zgd-note-border)" : "var(--zgd-border)",
        color: isNote ? "var(--zgd-note-ink)" : "var(--zgd-ink)",
        borderRadius: "var(--zgd-radius-md)",
      }}
      className={`border p-4 ${className}`}
    >
      {title ? (
        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold">
          {isNote ? <ZgdIcon icon={Lock} size="xs" /> : null}
          <span>{title}</span>
        </div>
      ) : null}
      <div className="text-xs leading-relaxed">{children}</div>
    </div>
  );
}

export function ZgdTextField({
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
        style={{ color: "var(--zgd-ink)" }}
        className="block text-xs font-semibold"
      >
        {label}
        {required ? (
          <span style={{ color: "var(--zgd-open-ink)" }} className="ml-1" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={`zgd-input w-full px-3 py-2 text-sm ${error ? "zgd-input-error" : ""}`}
        {...inputProps}
      />
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          style={{ color: "var(--zgd-open-ink)" }}
          className="flex items-center gap-1.5 text-xs font-semibold"
        >
          <ZgdIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} style={{ color: "var(--zgd-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function ZgdSwitch({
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
        <div style={{ color: "var(--zgd-ink)" }} className="text-sm font-semibold">
          {label}
        </div>
        {hint ? (
          <p style={{ color: "var(--zgd-ink-muted)" }} className="mt-0.5 text-xs leading-relaxed">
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
          backgroundColor: checked ? "var(--zgd-primary)" : "var(--zgd-border-strong)",
          borderRadius: "var(--zgd-radius-pill)",
        }}
        className="zgd-focus relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center transition-colors"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--zgd-ink-on-primary)" : "var(--zgd-surface)",
            transform: checked ? "translateX(22px)" : "translateX(3px)",
          }}
          className="inline-block h-4 w-4 rounded-full transition-transform"
        />
      </button>
    </div>
  );
}

export function ZgdTopBar({ section, locale = "zh" }: { section: string; locale?: ZgdLocale }) {
  const isZh = locale === "zh";
  return (
    <header
      style={{
        backgroundColor: "var(--zgd-kale)",
        borderBottom: "1px solid var(--zgd-kale-border)",
        color: "var(--zgd-kale-ink)",
      }}
      className="w-full"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <CanopyLeafMark />
          <span
            style={{ borderColor: "var(--zgd-kale-border)", color: "var(--zgd-kale-muted)" }}
            className="hidden truncate border-l pl-3 text-xs font-medium sm:inline-block"
          >
            {section}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            style={{
              backgroundColor: "var(--zgd-kale-hover)",
              borderColor: "var(--zgd-kale-border)",
              color: "var(--zgd-kale-ink)",
              borderRadius: "var(--zgd-radius-pill)",
            }}
            className="inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold"
          >
            <ZgdIcon icon={Headphones} size="xs" />
            <span>{isZh ? "在线 · 队列平静" : "Online · Calm Queue"}</span>
          </span>
        </div>
      </div>
    </header>
  );
}

export default function ZendeskGardenPrimitivesLab({ locale = "zh" }: { locale?: ZgdLocale }) {
  const isZh = locale === "zh";
  const [submitting, setSubmitting] = React.useState(false);
  const [composerMode, setComposerMode] = React.useState<"public" | "internal">("internal");
  const [tagValue, setTagValue] = React.useState("vat_invoice_eu");
  const [touched, setTouched] = React.useState(false);
  const [quietAlerts, setQuietAlerts] = React.useState(true);

  const tagError =
    touched && !/^[a-z0-9_]+$/.test(tagValue.trim())
      ? isZh
        ? "工单标签仅支持小写字母、数字和下划线。"
        : "Ticket tags accept lowercase letters, numbers, and underscores only."
      : undefined;

  const handleSimulateSubmit = () => {
    setSubmitting(true);
    window.setTimeout(() => setSubmitting(false), 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--zgd-bg)",
        color: "var(--zgd-ink)",
        fontFamily: "var(--zgd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <ZgdTopBar locale={locale} section={isZh ? "Garden 原语实验室" : "Primitives Lab"} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <section className="zgd-pane p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-1">
              <p
                style={{ color: "var(--zgd-terracotta-ink)", fontFamily: "var(--zgd-font-mono)" }}
                className="text-xs font-semibold tracking-[0.08em] uppercase"
              >
                NORDIC CALM · KALE #03363D · --zgd-*
              </p>
              <h1 className="text-xl font-bold tracking-[-0.015em] sm:text-2xl">
                {isZh
                  ? "Zendesk Garden 静谧客服原语实验室"
                  : "Zendesk Garden Calm Support Primitives"}
              </h1>
              <p style={{ color: "var(--zgd-ink-secondary)" }} className="max-w-2xl text-sm">
                {isZh
                  ? "检验深羽衣甘蓝绿顶栏、湛蓝主操作、工单五态徽章、公开回复与内部备注暖琥珀极性隔离及表单校验。"
                  : "Test Deep Kale chrome, Garden Blue actions, ticket status badges, Public vs Internal Note warm-ochre isolation, and accessible form fields."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ZgdTicketStatus status="new" locale={locale} />
              <ZgdTicketStatus status="open" locale={locale} />
              <ZgdTicketStatus status="pending" locale={locale} />
              <ZgdTicketStatus status="solved" locale={locale} />
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="zgd-pane min-w-0 space-y-4 p-5">
            <h2 className="text-base font-bold">
              {isZh ? "1. Garden 按钮层级与回复模式极性" : "1. Button Hierarchy & Reply Polarity"}
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <ZgdButton variant="primary" loading={submitting} onClick={handleSimulateSubmit}>
                <ZgdIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "提交并解决" : "Submit as Solved"}</span>
              </ZgdButton>
              <ZgdButton variant="kale">{isZh ? "应用宏指令" : "Apply Macro"}</ZgdButton>
              <ZgdButton variant="default">{isZh ? "转派二线" : "Escalate"}</ZgdButton>
              <ZgdButton variant="basic">{isZh ? "暂存草稿" : "Save Draft"}</ZgdButton>
              <ZgdButton variant="danger">{isZh ? "标记垃圾单" : "Mark Spam"}</ZgdButton>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setComposerMode("public")}
                style={{
                  backgroundColor:
                    composerMode === "public" ? "var(--zgd-primary-soft)" : "var(--zgd-surface)",
                  color:
                    composerMode === "public"
                      ? "var(--zgd-primary-soft-ink)"
                      : "var(--zgd-ink-secondary)",
                  borderColor:
                    composerMode === "public" ? "var(--zgd-primary)" : "var(--zgd-border)",
                  borderRadius: "var(--zgd-radius-sm)",
                }}
                className="zgd-focus inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold"
              >
                <ZgdIcon icon={MessageSquare} size="xs" />
                <span>{isZh ? "公开回复 (纯白)" : "Public Reply"}</span>
              </button>
              <button
                type="button"
                onClick={() => setComposerMode("internal")}
                style={{
                  backgroundColor:
                    composerMode === "internal" ? "var(--zgd-note-bg)" : "var(--zgd-surface)",
                  color:
                    composerMode === "internal"
                      ? "var(--zgd-note-ink)"
                      : "var(--zgd-ink-secondary)",
                  borderColor:
                    composerMode === "internal" ? "var(--zgd-note-border)" : "var(--zgd-border)",
                  borderRadius: "var(--zgd-radius-sm)",
                }}
                className="zgd-focus inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold"
              >
                <ZgdIcon icon={Lock} size="xs" />
                <span>{isZh ? "内部备注 (暖琥珀)" : "Internal Note"}</span>
              </button>
            </div>

            <ZgdWell
              tone={composerMode === "internal" ? "note" : "warm"}
              title={
                composerMode === "internal"
                  ? isZh
                    ? "内部备注 · 仅团队成员可见"
                    : "Internal Note · Private to Agents"
                  : isZh
                    ? "公开回复 · 将同步邮件发送给客户"
                    : "Public Reply · Visible to Customer"
              }
            >
              {composerMode === "internal"
                ? isZh
                  ? "财务后台已确认欧盟 VAT 税号有效，可直接点击右侧 Reissue VAT 宏指令补发新账单。"
                  : "Finance verified the EU VAT ID in the ledger; click the Reissue VAT macro to dispatch the updated invoice."
                : isZh
                  ? "您好 Mia，我们已为您更新账单抬头并重新生成 PDF 发票，请查收附件。"
                  : "Hi Mia, we updated your billing address and attached the refreshed VAT invoice PDF."}
            </ZgdWell>
          </div>

          <div className="zgd-pane min-w-0 space-y-4 p-5">
            <h2 className="text-base font-bold">
              {isZh
                ? "2. 标签校验、静默开关与骨架加载"
                : "2. Tag Validation, Quiet Switch & Skeleton"}
            </h2>
            <ZgdTextField
              id="zgd-tag-field"
              label={isZh ? "工单分类标签 (Tag)" : "Ticket Classification Tag"}
              required
              value={tagValue}
              onChange={(e) => {
                setTouched(true);
                setTagValue(e.target.value);
              }}
              error={tagError}
              hint={
                isZh
                  ? "仅允许小写字母、数字和下划线。"
                  : "Use lowercase letters, digits, and underscores."
              }
            />
            <div className="flex flex-wrap gap-2">
              <ZgdButton
                size="sm"
                variant="basic"
                onClick={() => {
                  setTouched(true);
                  setTagValue("VIP Billing!");
                }}
              >
                {isZh ? "模拟错误态" : "Simulate Error"}
              </ZgdButton>
              <ZgdButton
                size="sm"
                variant="basic"
                onClick={() => {
                  setTouched(true);
                  setTagValue("vat_invoice_eu");
                }}
              >
                {isZh ? "恢复合法标签" : "Reset Valid"}
              </ZgdButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--zgd-surface-warm)",
                borderColor: "var(--zgd-border-subtle)",
                borderRadius: "var(--zgd-radius-md)",
              }}
              className="border px-4 py-1"
            >
              <ZgdSwitch
                checked={quietAlerts}
                onChange={setQuietAlerts}
                label={isZh ? "启用北欧低干扰 SLA 提醒" : "Enable Low-Fatigue SLA Nudges"}
                hint={
                  isZh
                    ? "仅在距 SLA 截止不足 15 分钟时温和提示，避免高频声音打断。"
                    : "Surfaces calm visual nudges only within 15 minutes of SLA breach."
                }
              />
            </div>

            <div
              style={{
                backgroundColor: "var(--zgd-bg)",
                borderColor: "var(--zgd-border-subtle)",
                borderRadius: "var(--zgd-radius-md)",
              }}
              className="space-y-2.5 border p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ color: "var(--zgd-ink-muted)" }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold"
                >
                  <ZgdIcon icon={Inbox} size="xs" />
                  <span>{isZh ? "同步历史工单上下文" : "Syncing customer history"}</span>
                </span>
                <ZgdDotsLoader label={isZh ? "加载中" : "Loading"} />
              </div>
              <ZgdSkeleton className="h-3.5 w-3/4" />
              <ZgdSkeleton className="h-3 w-full" />
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                <span
                  style={{ color: "var(--zgd-terracotta-ink)" }}
                  className="inline-flex items-center gap-1 font-mono font-semibold"
                >
                  <ZgdIcon icon={Clock} size="xs" />
                  <span>SLA 00:42m</span>
                </span>
                <span
                  style={{ color: "var(--zgd-ink-muted)" }}
                  className="inline-flex items-center gap-1"
                >
                  <ZgdIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "支持减弱动态" : "Reduced-motion safe"}</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="zgd-well flex flex-wrap items-center justify-between gap-3 p-4">
          <span className="inline-flex items-center gap-2 text-xs font-semibold">
            <ZgdIcon icon={CheckCircle2} size="sm" />
            <span>
              {isZh
                ? "所有文本、工单徽章、深甘蓝绿顶栏与暖琥珀内部备注均已验证 >= 5.0:1 AA 对比度。"
                : "All copy, ticket badges, Deep Kale chrome, and warm ochre internal notes verify >= 5.0:1 AA."}
            </span>
          </span>
          <span
            style={{
              backgroundColor: "var(--zgd-sand)",
              color: "var(--zgd-terracotta-ink)",
              borderRadius: "var(--zgd-radius-pill)",
            }}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-bold"
          >
            <ZgdIcon icon={Sparkles} size="xs" />
            <span>Nordic Calm</span>
          </span>
        </section>
      </main>
    </div>
  );
}
