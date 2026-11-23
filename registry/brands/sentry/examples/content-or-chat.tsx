import { Activity, Clock, Code2, GitCommitHorizontal, Globe, Layers, Terminal } from "lucide-react";
import * as React from "react";
import {
  SentryBadge,
  SentryButton,
  SentryCard,
  SentryIcon,
  SentrySparkline,
  SentryStackFrameCard,
  type StackFrame,
} from "../primitives";

const TRACE_FRAMES: StackFrame[] = [
  {
    id: "f-1",
    file: "apps/api/checkout/ledger.ts",
    fn: "finalizeCharge",
    line: 84,
    col: 19,
    inApp: true,
    code: [
      { lineNo: 81, text: "export async function finalizeCharge(order: Order) {" },
      { lineNo: 82, text: "  if (!order.entries.length) throw new EmptyLedgerError();" },
      { lineNo: 83, text: "  const row = order.entries[order.primaryIndex];" },
      { lineNo: 84, text: "  return await gateway.capture(row.ledgerId.trim());", offending: true },
      { lineNo: 85, text: "}" },
    ],
  },
  {
    id: "f-2",
    file: "apps/api/routes/pay.ts",
    fn: "handlePostPayment",
    line: 41,
    col: 11,
    inApp: true,
    code: [
      { lineNo: 39, text: "const order = await loadOrderWithLock(ctx.params.id);" },
      { lineNo: 40, text: "ctx.span.setTag('currency', order.currency);" },
      { lineNo: 41, text: "const receipt = await finalizeCharge(order);", offending: true },
      { lineNo: 42, text: "return ctx.json({ ok: true, receipt });" },
    ],
  },
  {
    id: "f-3",
    file: "node_modules/hono/dist/compose.js",
    fn: "dispatch",
    line: 22,
    col: 17,
    inApp: false,
    code: [
      { lineNo: 21, text: "const fn = middleware[index];" },
      {
        lineNo: 22,
        text: "return Promise.resolve(fn(context, () => dispatch(index + 1)));",
        offending: true,
      },
    ],
  },
];

type CrumbKind = "http" | "ui.click" | "query" | "console" | "error";

interface Breadcrumb {
  id: string;
  time: string;
  kind: CrumbKind;
  message: { zh: string; en: string };
  meta: string;
}

const BREADCRUMBS: Breadcrumb[] = [
  {
    id: "b-1",
    time: "14:21:02.114",
    kind: "ui.click",
    message: {
      zh: "用户点击 button#checkout-confirm-btn",
      en: "User clicked button#checkout-confirm-btn",
    },
    meta: "checkout.tsx",
  },
  {
    id: "b-2",
    time: "14:21:02.189",
    kind: "http",
    message: {
      zh: "POST /api/v2/orders/ord_8821/pay -> 500",
      en: "POST /api/v2/orders/ord_8821/pay -> 500",
    },
    meta: "142ms",
  },
  {
    id: "b-3",
    time: "14:21:02.215",
    kind: "query",
    message: {
      zh: "SELECT * FROM ledger_entries WHERE order_id = $1",
      en: "SELECT * FROM ledger_entries WHERE order_id = $1",
    },
    meta: "pg-primary · 11ms",
  },
  {
    id: "b-4",
    time: "14:21:02.240",
    kind: "console",
    message: {
      zh: "WARN primaryIndex=2 超出返回的 1 条分录长度",
      en: "WARN primaryIndex=2 exceeded 1 returned entry",
    },
    meta: "ledger.ts:83",
  },
  {
    id: "b-5",
    time: "14:21:02.244",
    kind: "error",
    message: {
      zh: "TypeError: Cannot read properties of undefined (reading 'ledgerId')",
      en: "TypeError: Cannot read properties of undefined (reading 'ledgerId')",
    },
    meta: "unhandled",
  },
];

export default function SentryContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [inAppOnly, setInAppOnly] = React.useState(false);
  const [expandedIds, setExpandedIds] = React.useState<string[]>(["f-1"]);
  const [crumbFilter, setCrumbFilter] = React.useState<"all" | CrumbKind>("all");

  const visibleFrames = inAppOnly ? TRACE_FRAMES.filter((f) => f.inApp) : TRACE_FRAMES;
  const visibleCrumbs =
    crumbFilter === "all" ? BREADCRUMBS : BREADCRUMBS.filter((c) => c.kind === crumbFilter);

  const toggleFrame = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--snt-bg-canvas)",
        color: "var(--snt-ink)",
        fontFamily: "var(--snt-font-sans)",
      }}
      className="min-w-0 space-y-5 overflow-x-hidden p-4 sm:p-6"
    >
      {/* Issue Detail Header */}
      <SentryCard className="p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <SentryBadge tone="error" dot pulse mono>
                FATAL
              </SentryBadge>
              <span
                style={{ fontFamily: "var(--snt-font-mono)", color: "var(--snt-ink-muted)" }}
                className="text-xs font-semibold"
              >
                FW-API-9042 · checkout-api
              </span>
              <SentryBadge tone="iris" mono>
                v4.18.2
              </SentryBadge>
            </div>
            <h1
              style={{ fontFamily: "var(--snt-font-mono)" }}
              className="text-base font-bold break-words sm:text-lg"
            >
              TypeError: Cannot read properties of undefined (reading &apos;ledgerId&apos;)
            </h1>
            <div
              style={{ color: "var(--snt-ink-secondary)" }}
              className="flex flex-wrap items-center gap-3 text-xs"
            >
              <span className="inline-flex items-center gap-1 font-mono">
                <SentryIcon
                  icon={GitCommitHorizontal}
                  size="xs"
                  className="text-[var(--snt-iris)]"
                />
                {isZh ? "可疑提交 a8f31c9 (lin.chen)" : "Suspect commit a8f31c9 (lin.chen)"}
              </span>
              <span className="inline-flex items-center gap-1 font-mono">
                <SentryIcon icon={Globe} size="xs" />
                ap-southeast-1
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <div className="text-right">
              <div style={{ color: "var(--snt-ink-muted)" }} className="text-[10.5px]">
                {isZh ? "14 天无崩溃率" : "14d Crash-Free"}
              </div>
              <div
                style={{ color: "var(--snt-success-ink)" }}
                className="snt-tabular font-mono text-base font-bold"
              >
                99.84%
              </div>
            </div>
            <SentrySparkline
              data={[99.4, 99.6, 99.5, 99.7, 99.8, 99.84]}
              tone="success"
              width={86}
              height={28}
              showArea
            />
          </div>
        </div>

        {/* Tag pills strip */}
        <div
          style={{ borderColor: "var(--snt-border)" }}
          className="mt-4 flex flex-wrap gap-2 border-t pt-3"
        >
          {[
            ["runtime", "node 22.14"],
            ["browser", "Chrome 134"],
            ["os", "macOS 15.2"],
            ["transaction", "POST /orders/:id/pay"],
            ["handled", "no"],
          ].map(([k, v]) => (
            <div
              key={k}
              style={{
                borderColor: "var(--snt-border)",
                borderRadius: "var(--snt-radius-xs)",
                fontFamily: "var(--snt-font-mono)",
              }}
              className="inline-flex overflow-hidden border text-[11px]"
            >
              <span
                style={{
                  backgroundColor: "var(--snt-bg-subtle)",
                  color: "var(--snt-ink-muted)",
                }}
                className="px-2 py-0.5"
              >
                {k}
              </span>
              <span
                style={{
                  backgroundColor: "var(--snt-bg-card)",
                  color: k === "handled" ? "var(--snt-error-ink)" : "var(--snt-ink)",
                }}
                className="px-2 py-0.5 font-semibold"
              >
                {v}
              </span>
            </div>
          ))}
        </div>
      </SentryCard>

      {/* Expandable Interactive Stacktrace */}
      <SentryCard className="overflow-hidden">
        <div
          style={{
            backgroundColor: "var(--snt-bg-subtle)",
            borderColor: "var(--snt-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        >
          <div className="flex items-center gap-2">
            <SentryIcon icon={Code2} size="sm" className="text-[var(--snt-iris)]" />
            <h2 style={{ fontFamily: "var(--snt-font-display)" }} className="text-sm font-bold">
              {isZh ? "交互式堆栈追踪 (Stacktrace)" : "Interactive Stacktrace"}
            </h2>
            <SentryBadge tone="neutral" mono>
              {visibleFrames.length} {isZh ? "帧" : "frames"}
            </SentryBadge>
          </div>
          <div className="flex items-center gap-1.5">
            <SentryButton
              variant={inAppOnly ? "iris" : "outline"}
              size="sm"
              onClick={() => setInAppOnly(true)}
            >
              In-App
            </SentryButton>
            <SentryButton
              variant={!inAppOnly ? "iris" : "outline"}
              size="sm"
              onClick={() => setInAppOnly(false)}
            >
              {isZh ? "完整堆栈" : "Full"}
            </SentryButton>
          </div>
        </div>

        <div>
          {visibleFrames.map((frame) => (
            <SentryStackFrameCard
              key={frame.id}
              frame={frame}
              expanded={expandedIds.includes(frame.id)}
              onToggle={() => toggleFrame(frame.id)}
              locale={locale}
            />
          ))}
        </div>
      </SentryCard>

      {/* Breadcrumb Timeline */}
      <SentryCard className="overflow-hidden">
        <div
          style={{
            backgroundColor: "var(--snt-bg-subtle)",
            borderColor: "var(--snt-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        >
          <div className="flex items-center gap-2">
            <SentryIcon icon={Activity} size="sm" className="text-[var(--snt-iris)]" />
            <h2 style={{ fontFamily: "var(--snt-font-display)" }} className="text-sm font-bold">
              {isZh ? "面包屑时间轴 (Breadcrumbs)" : "Breadcrumb Timeline"}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-1">
            {(["all", "http", "ui.click", "query", "console", "error"] as const).map((kind) => {
              const active = crumbFilter === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setCrumbFilter(kind)}
                  style={{
                    backgroundColor: active ? "var(--snt-iris)" : "var(--snt-bg-card)",
                    color: active ? "var(--snt-ink-on-iris)" : "var(--snt-ink-secondary)",
                    borderColor: active ? "var(--snt-iris)" : "var(--snt-border)",
                    borderRadius: "var(--snt-radius-xs)",
                  }}
                  className="cursor-pointer border px-2 py-0.5 font-mono text-[10.5px] font-semibold transition-colors"
                >
                  {kind}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[var(--snt-border)]">
          {visibleCrumbs.map((crumb) => {
            const tone =
              crumb.kind === "error"
                ? "error"
                : crumb.kind === "console"
                  ? "warning"
                  : crumb.kind === "http" || crumb.kind === "query"
                    ? "info"
                    : "iris";
            return (
              <div
                key={crumb.id}
                style={{
                  backgroundColor:
                    crumb.kind === "error" ? "var(--snt-bg-code-highlight)" : "transparent",
                }}
                className="flex flex-col gap-1.5 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <SentryBadge tone={tone} mono>
                    {crumb.kind}
                  </SentryBadge>
                  <span
                    style={{
                      fontFamily:
                        crumb.kind === "query" || crumb.kind === "http"
                          ? "var(--snt-font-mono)"
                          : "var(--snt-font-sans)",
                      color: crumb.kind === "error" ? "var(--snt-error-ink)" : "var(--snt-ink)",
                    }}
                    className="min-w-0 truncate text-xs font-medium"
                  >
                    {isZh ? crumb.message.zh : crumb.message.en}
                  </span>
                </div>
                <div
                  style={{ color: "var(--snt-ink-muted)" }}
                  className="snt-tabular flex shrink-0 items-center gap-3 font-mono text-[11px]"
                >
                  <span className="inline-flex items-center gap-1">
                    <SentryIcon icon={crumb.kind === "query" ? Layers : Terminal} size="xs" />
                    {crumb.meta}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <SentryIcon icon={Clock} size="xs" />
                    {crumb.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </SentryCard>
    </div>
  );
}
