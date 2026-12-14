import { ToneEmptyState } from "@registry/systems/brands/tone/modules/empty-state";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneBanner } from "@registry/systems/brands/tone/modules/ui/banner";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  ToneCallout,
  type ToneCalloutVariant,
} from "@registry/systems/brands/tone/modules/ui/callout";
import { ToneMeter } from "@registry/systems/brands/tone/modules/ui/meter";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneProgressRing } from "@registry/systems/brands/tone/modules/ui/progress-ring";
import { ToneSkeleton } from "@registry/systems/brands/tone/modules/ui/skeleton";
import { ToneSpinner } from "@registry/systems/brands/tone/modules/ui/spinner";
import { ToneStatusView } from "@registry/systems/brands/tone/modules/ui/status-view";
import { toneToast, ToneToaster } from "@registry/systems/brands/tone/modules/ui/toaster";
import type { Locale } from "@tonenote/core";
import { Inbox } from "lucide-react";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

function ProgressDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [value, setValue] = React.useState(68);
  const done = value >= 100;

  return (
    <div className="w-full max-w-md rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <div className="text-[14px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "构建并同步注册表产物" : "Build & sync registry bundle"}
          </div>
          <div className="mt-0.5 font-mono text-[13px] text-[var(--tone-ink-muted)]">
            edge-prod · 87 items
          </div>
        </div>
        <ToneBadge tone={done ? "success" : "info"} dot>
          {done ? (isZh ? "已完成" : "Complete") : isZh ? "进行中" : "Running"}
        </ToneBadge>
      </div>
      <div className="space-y-3">
        <ToneProgress
          value={value}
          tone={done ? "success" : "accent"}
          label={isZh ? "总进度" : "Overall"}
          showValue
        />
        <ToneProgress
          value={Math.min(100, Math.round(value * 1.15))}
          tone="primary"
          label={isZh ? "静态类型校验" : "Typecheck"}
          size="sm"
          showValue
        />
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3">
        <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">
          {value === 100 ? "87 / 87" : `${Math.round((value / 100) * 87)} / 87`}
        </span>
        <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          <button
            type="button"
            onClick={() => setValue((v) => Math.max(0, v - 15))}
            className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 font-mono text-[13px] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-surface)] hover:text-[var(--tone-ink)]"
          >
            -15%
          </button>
          <button
            type="button"
            onClick={() => setValue((v) => Math.min(100, v + 15))}
            className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 font-mono text-[13px] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-surface)] hover:text-[var(--tone-ink)]"
          >
            +15%
          </button>
          <button
            type="button"
            onClick={() => setValue(done ? 42 : 100)}
            className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[14px] font-medium text-[var(--tone-ink)]"
          >
            {done ? (isZh ? "重置" : "Reset") : "100%"}
          </button>
        </div>
      </div>
    </div>
  );
}

function MeterDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [usage, setUsage] = React.useState(68);
  const presets = [
    { value: 34, label: isZh ? "正常 34%" : "Healthy 34%" },
    { value: 72, label: isZh ? "预警 72%" : "Elevated 72%" },
    { value: 92, label: isZh ? "临限 92%" : "Critical 92%" },
  ] as const;

  return (
    <div className="w-full max-w-md rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
          {isZh ? "节点资源配额" : "Node Resource Quota"}
        </span>
        <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">{usage} / 100 GB</span>
      </div>
      <div className="space-y-3">
        <ToneMeter
          value={usage}
          max={100}
          tone="auto"
          label={isZh ? "持久化存储" : "Persistent volume"}
          showValue
        />
        <ToneMeter
          value={42}
          max={100}
          tone="auto"
          size="sm"
          label={isZh ? "构建缓存卷" : "Build cache"}
          showValue
        />
      </div>
      <div className="mt-4 flex justify-center">
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {presets.map((preset) => {
            const active = usage === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() => setUsage(preset.value)}
                className={`tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[14px] transition-colors ${
                  active
                    ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SpinnerDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [busy, setBusy] = React.useState(true);

  return (
    <div className="w-full max-w-md space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ToneSpinner size="sm" locale={locale} />
          <div>
            <div className="text-[14px] font-medium text-[var(--tone-ink)]">
              {busy
                ? isZh
                  ? "正在校验 87 项注册表产物…"
                  : "Verifying 87 registry items…"
                : isZh
                  ? "队列空闲 · 等待触发"
                  : "Queue idle · Ready"}
            </div>
            <div className="tone-tabular mt-0.5 text-[14px] text-[var(--tone-ink-muted)]">
              cloudflare-edge · sha256
            </div>
          </div>
        </div>
        <ToneButton size="sm" variant="outline" onClick={() => setBusy((v) => !v)}>
          {busy ? (
            <span className="inline-flex items-center gap-1.5">
              <ToneSpinner size="xs" locale={locale} />
              <span>{isZh ? "同步中" : "Syncing"}</span>
            </span>
          ) : isZh ? (
            "开始同步"
          ) : (
            "Sync now"
          )}
        </ToneButton>
      </div>
      <div className="grid grid-cols-4 gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
        {(["xs", "sm", "md", "lg"] as const).map((sz) => (
          <div
            key={sz}
            className="flex flex-col items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] py-2.5"
          >
            <ToneSpinner size={sz} locale={locale} />
            <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">{sz}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkeletonDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [loading, setLoading] = React.useState(true);

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex justify-center">
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          <button
            type="button"
            onClick={() => setLoading(true)}
            className={`tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-3 py-1 text-[14px] transition-colors ${
              loading
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {isZh ? "骨架加载态" : "Loading"}
          </button>
          <button
            type="button"
            onClick={() => setLoading(false)}
            className={`tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-3 py-1 text-[14px] transition-colors ${
              !loading
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {isZh ? "已就绪内容" : "Loaded"}
          </button>
        </div>
      </div>
      <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        {loading ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <ToneSkeleton className="h-9 w-9 shrink-0" rounded="full" />
              <div className="min-w-0 flex-1 space-y-2">
                <ToneSkeleton className="h-3.5 w-2/3" />
                <ToneSkeleton className="h-2.5 w-2/5" />
              </div>
              <ToneSkeleton className="h-5 w-14" rounded="full" />
            </div>
            <ToneSkeleton className="h-2.5 w-full" />
            <ToneSkeleton className="h-2.5 w-4/5" />
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] font-mono text-[13px] font-semibold text-[var(--tone-ink)]">
                  LW
                </span>
                <div>
                  <div className="text-[14px] font-semibold text-[var(--tone-ink)]">Lin Wei</div>
                  <div className="tone-tabular mt-0.5 text-[14px] text-[var(--tone-ink-muted)]">
                    v2.0.4 · 2m ago
                  </div>
                </div>
              </div>
              <ToneBadge tone="success" dot>
                {isZh ? "已通过" : "Ready"}
              </ToneBadge>
            </div>
            <p className="text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {isZh
                ? "最新版本的页面样式与交互检查已全部完成，可以随时发布。"
                : "Latest layout and interaction checks passed and are ready to ship."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function BannerDemo({ locale }: { locale: Locale }) {
  const [visible, setVisible] = React.useState(true);
  if (!visible) {
    return (
      <ToneButton variant="outline" size="sm" onClick={() => setVisible(true)}>
        {locale === "zh" ? "重新显示横幅" : "Restore banner"}
      </ToneButton>
    );
  }
  return (
    <div className="w-full max-w-lg space-y-2.5">
      <ToneBanner
        locale={locale}
        tone="info"
        title={locale === "zh" ? "版本更新可用" : "Update available"}
        dismissible
        onDismiss={() => setVisible(false)}
      >
        {locale === "zh"
          ? "v2.4 运行时已发布，支持按地域自动切换就近节点。"
          : "v2.4 runtime is live with automatic region failover."}
      </ToneBanner>
      <ToneBanner
        locale={locale}
        tone="warning"
        title={locale === "zh" ? "配额提醒" : "Quota notice"}
      >
        {locale === "zh" ? "本月 API 用量已达 85%。" : "Monthly API usage reached 85%."}
      </ToneBanner>
    </div>
  );
}

function ToasterDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  return (
    <ToneToaster position="bottom-right">
      <div className="flex flex-wrap items-center justify-center gap-2.5 py-6">
        <ToneButton
          variant="glass"
          className="h-10 px-5"
          onClick={() =>
            toneToast.success(isZh ? "配置已保存" : "Settings saved", {
              description: isZh ? "更改已同步至边缘节点" : "Changes synced to edge nodes",
            })
          }
        >
          {isZh ? "触发通知" : "Show toast"}
        </ToneButton>
        <ToneButton
          variant="accent"
          className="h-10 px-5"
          onClick={() => toneToast.info(isZh ? "已开始后台构建" : "Build queued")}
        >
          {isZh ? "信息提示" : "Info"}
        </ToneButton>
        <ToneButton
          variant="destructive"
          className="h-10 px-5"
          onClick={() => toneToast.error(isZh ? "部署失败，请检查日志" : "Deployment failed")}
        >
          {isZh ? "错误警告" : "Error"}
        </ToneButton>
      </div>
    </ToneToaster>
  );
}

function EmptyStateDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [resetCount, setResetCount] = React.useState(0);
  return (
    <ToneEmptyState
      illustration="search"
      title={isZh ? "暂无匹配记录" : "No matching records"}
      description={
        resetCount > 0
          ? isZh
            ? `已重置筛选条件（第 ${resetCount} 次）`
            : `Filters reset (${resetCount}x)`
          : isZh
            ? "当前工作区与时间范围内没有匹配的日志记录。"
            : "No logs match the selected workspace and time window."
      }
      action={
        <ToneButton size="sm" variant="outline" onClick={() => setResetCount((c) => c + 1)}>
          {isZh ? "清空筛选" : "Clear filters"}
        </ToneButton>
      }
    />
  );
}

function StatusViewDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [status, setStatus] = React.useState<"404" | "500" | "offline" | "rate-limited">("404");
  const [retries, setRetries] = React.useState(0);
  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex justify-center">
        <div className="inline-flex flex-wrap rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(["404", "500", "offline", "rate-limited"] as const).map((kind) => {
            const active = status === kind;
            return (
              <button
                key={kind}
                type="button"
                onClick={() => {
                  setStatus(kind);
                  setRetries(0);
                }}
                className={`tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 font-mono text-[13px] transition-colors ${
                  active
                    ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                }`}
              >
                {kind}
              </button>
            );
          })}
        </div>
      </div>
      <ToneStatusView
        status={status}
        traceId={retries > 0 ? `req_94f2a8c · retry #${retries}` : "req_94f2a8c"}
        primaryAction={{
          label: isZh ? "重试请求" : "Retry",
          onClick: () => setRetries((n) => n + 1),
        }}
        locale={locale}
      />
    </div>
  );
}

function ProgressRingDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [value, setValue] = React.useState(78);
  const [indeterminate, setIndeterminate] = React.useState(false);

  return (
    <div className="w-full max-w-md space-y-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <ToneProgressRing
            value={value}
            indeterminate={indeterminate}
            size="lg"
            tone="auto"
            showValue
            locale={locale}
          />
          <div>
            <div className="text-[14px] font-semibold text-[var(--tone-ink)]">
              {isZh ? "节点健康评分" : "Node health score"}
            </div>
            <div className="tone-tabular mt-0.5 text-[14px] text-[var(--tone-ink-muted)]">
              {indeterminate
                ? isZh
                  ? "轮询采样中..."
                  : "Polling telemetry..."
                : value >= 75
                  ? isZh
                    ? "状态正常 · ≥ 75%"
                    : "Healthy · ≥ 75%"
                  : value >= 40
                    ? isZh
                      ? "关注阈值 · 40–74%"
                      : "Elevated · 40–74%"
                    : isZh
                      ? "告警阈值 · < 40%"
                      : "Critical · < 40%"}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ToneProgressRing locale={locale} value={value} size="sm" tone="accent" />
          <ToneProgressRing locale={locale} value={value} size="xs" tone="default" />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
        <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {([28, 62, 78, 100] as const).map((pct) => (
            <button
              key={pct}
              type="button"
              onClick={() => {
                setIndeterminate(false);
                setValue(pct);
              }}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 font-mono text-[13px] transition-colors",
                !indeterminate && value === pct
                  ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {pct}%
            </button>
          ))}
        </div>

        <ToneButton
          size="sm"
          variant={indeterminate ? "primary" : "outline"}
          onClick={() => setIndeterminate((v) => !v)}
        >
          {indeterminate
            ? isZh
              ? "切回确定进度"
              : "Determinate"
            : isZh
              ? "不定态"
              : "Indeterminate"}
        </ToneButton>
      </div>
    </div>
  );
}

function CalloutDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [variant, setVariant] = React.useState<ToneCalloutVariant>("note");
  const [collapsible, setCollapsible] = React.useState(false);

  const variants: ReadonlyArray<{ id: ToneCalloutVariant; en: string; zh: string }> = [
    { id: "note", en: "Note", zh: "备注" },
    { id: "tip", en: "Tip", zh: "提示" },
    { id: "important", en: "Important", zh: "重要" },
    { id: "warning", en: "Warning", zh: "警告" },
    { id: "caution", en: "Caution", zh: "注意" },
    { id: "quote", en: "Quote", zh: "引用" },
  ];

  const copyMap: Record<ToneCalloutVariant, { body: string; cite?: string }> = {
    note: {
      body: isZh
        ? "节点下线期间将保留现有连接最多 30 秒，确保正在进行的请求平稳完成。"
        : "Edge nodes retain active connections for up to 30 seconds during regional drain.",
    },
    tip: {
      body: isZh
        ? "对高频轮询接口传入 ETag 请求头，数据未变更时直接返回 304 以节省带宽。"
        : "Send ETag headers on polling endpoints to receive lightweight 304 responses when unchanged.",
    },
    important: {
      body: isZh
        ? "生产环境 Webhook 仅支持 TLS 1.2 及以上协议，系统将拒绝自签名证书。"
        : "Production webhooks require TLS 1.2 or newer and reject self-signed certificates.",
    },
    warning: {
      body: isZh
        ? "单工作区请求速率超过每分钟 1,200 次时将触发限流，并返回 Retry-After 响应头。"
        : "Workspaces exceeding 1,200 requests per minute receive HTTP 429 with a Retry-After header.",
    },
    caution: {
      body: isZh
        ? "吊销生产环境的访问令牌会立即断开在线客户端连接，请提前轮换备用令牌。"
        : "Revoking a production key disconnects active clients immediately; rotate backup keys first.",
    },
    quote: {
      body: isZh
        ? "只有可量化的延迟才适合写入 SLO，其余假设都需要基准测试验证。"
        : "Only measurable latency belongs in an SLO; everything else is an unverified assumption.",
      cite: "Release Runbook · v2.4",
    },
  };

  return (
    <div className="w-full max-w-lg rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2.5">
        <div
          role="tablist"
          aria-label={isZh ? "提示块类型" : "Callout variant"}
          className="inline-flex flex-wrap items-center gap-1"
        >
          {variants.map((item) => {
            const active = variant === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setVariant(item.id)}
                className={[
                  "tone-focus relative cursor-pointer px-2 py-1 text-[13px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  active
                    ? "text-[var(--tone-ink)] after:absolute after:right-2 after:-bottom-2.5 after:left-2 after:h-[2px] after:rounded-full after:bg-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={collapsible}
          onClick={() => setCollapsible((c) => !c)}
          className={[
            "tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 py-1 text-[13px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
            collapsible
              ? "bg-[var(--tone-bg-selected)] text-[var(--tone-accent-ink)]"
              : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
          ].join(" ")}
        >
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full"
            style={{
              backgroundColor: collapsible ? "var(--tone-accent)" : "var(--tone-border-strong)",
            }}
          />
          <span>{isZh ? "可折叠" : "Collapsible"}</span>
        </button>
      </div>

      <ToneCallout
        variant={variant}
        collapsible={collapsible}
        cite={copyMap[variant].cite}
        locale={locale}
      >
        {copyMap[variant].body}
      </ToneCallout>
    </div>
  );
}

export const FEEDBACK_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "alert",
    name: "Alert",
    nameZh: "提示条",
    exportName: "ToneAlert",
    category: "data",
    registryItem: "alert",
    keywords: ["callout", "notice", "warning", "error", "提示", "警告"],
    code: `import { ToneAlert } from "@/components/ui/alert";

export function Example() {
  return (
    <ToneAlert tone="info" title="Heads up">
      Changes take effect after saving.
    </ToneAlert>
  );
}`,
    props: [
      {
        name: "tone",
        type: '"neutral" | "info" | "success" | "warning" | "danger" | "ai"',
        defaultValue: '"neutral"',
        descriptionZh: "提示语义色调。",
        descriptionEn: "Semantic tone.",
      },
      { name: "title", type: "string", descriptionZh: "提示标题。", descriptionEn: "Alert title." },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-md space-y-3">
        <ToneAlert locale={locale} tone="info" title={locale === "zh" ? "提示" : "Info"}>
          {locale === "zh" ? "设置保存后立即生效。" : "Changes take effect after saving."}
        </ToneAlert>
        <ToneAlert locale={locale} tone="warning" title={locale === "zh" ? "注意" : "Warning"}>
          {locale === "zh" ? "此操作不可撤销。" : "This action cannot be undone."}
        </ToneAlert>
      </div>
    ),
    renderThumbnail: (locale) => (
      <div className="w-48">
        <ToneAlert locale={locale} tone="info" title="Synced">
          3 nodes updated.
        </ToneAlert>
      </div>
    ),
  },
  {
    slug: "banner",
    name: "Banner",
    nameZh: "通栏公告",
    exportName: "ToneBanner",
    category: "data",
    registryItem: "banner",
    keywords: ["announcement", "notice", "strip", "bar", "公告栏", "横幅"],
    code: `import { ToneBanner } from "@/components/ui/banner";

export function Example() {
  return (
    <ToneBanner tone="info" title="Deploy complete" dismissible>
      Release v2.4 is live across 12 edge regions.
    </ToneBanner>
  );
}`,
    props: [
      {
        name: "tone",
        type: '"neutral" | "info" | "success" | "warning" | "danger" | "ai"',
        defaultValue: '"neutral"',
        descriptionZh: "语义色带。",
        descriptionEn: "Semantic tone.",
      },
      {
        name: "dismissible",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "允许关闭。",
        descriptionEn: "Show dismiss control.",
      },
    ],
    renderDemo: (locale) => <BannerDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-48 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-warning)]/35 bg-[var(--tone-warning-soft)] px-3 py-2 text-[14px] text-[var(--tone-warning-ink)]">
        <span className="font-medium">Quota at 85%</span>
        <span>×</span>
      </div>
    ),
  },
  {
    slug: "toaster",
    name: "Toaster",
    nameZh: "轻提示通知",
    exportName: "ToneToaster",
    category: "data",
    registryItem: "toaster",
    keywords: ["toast", "snackbar", "notification", "sonner", "消息提示"],
    code: `import { ToneToaster, toneToast } from "@/components/ui/toaster";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneToaster>
      <ToneButton onClick={() => toneToast.success("Saved")}>Trigger toast</ToneButton>
    </ToneToaster>
  );
}`,
    props: [
      {
        name: "position",
        type: '"top-right" | "bottom-right" | "bottom-center"',
        defaultValue: '"bottom-right"',
        descriptionZh: "通知弹出停靠位置。",
        descriptionEn: "Viewport anchor position.",
      },
      {
        name: "children",
        type: "React.ReactNode",
        descriptionZh: "包裹应用根节点。",
        descriptionEn: "App tree children.",
      },
    ],
    renderDemo: (locale) => <ToasterDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-48 items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[14px]">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--tone-success)]" />
          <span className="font-medium text-[var(--tone-ink)]">Settings saved</span>
        </span>
        <span className="text-[var(--tone-ink-faint)]">×</span>
      </div>
    ),
  },
  {
    slug: "progress",
    name: "Progress",
    nameZh: "进度条",
    exportName: "ToneProgress",
    category: "data",
    registryItem: "progress",
    keywords: ["bar", "loading", "percent", "进度条"],
    code: `import { ToneProgress } from "@/components/ui/progress";

export function Example() {
  return <ToneProgress value={68} tone="primary" label="Sync" showValue />;
}`,
    props: [
      {
        name: "value",
        type: "number",
        descriptionZh: "当前进度值。",
        descriptionEn: "Progress value.",
      },
      {
        name: "tone",
        type: '"primary" | "accent" | "success" | "warning" | "danger"',
        defaultValue: '"primary"',
        descriptionZh: "进度条色调。",
        descriptionEn: "Bar tone.",
      },
    ],
    renderDemo: (locale) => <ProgressDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
        <ToneProgress value={68} tone="accent" label="Sync" showValue size="sm" />
      </div>
    ),
  },
  {
    slug: "meter",
    name: "Meter",
    nameZh: "用量仪表条",
    exportName: "ToneMeter",
    category: "data",
    registryItem: "meter",
    keywords: ["quota", "capacity", "gauge", "usage", "仪表条", "用量"],
    code: `import { ToneMeter } from "@/components/ui/meter";

export function Example() {
  return (
    <div className="w-full max-w-sm space-y-3">
      <ToneMeter value={42} max={100} tone="auto" label="Memory" showValue />
      <ToneMeter value={88} max={100} tone="auto" label="Disk quota" showValue />
    </div>
  );
}`,
    props: [
      {
        name: "value",
        type: "number",
        descriptionZh: "当前读数。",
        descriptionEn: "Current numeric reading.",
      },
      {
        name: "tone",
        type: '"neutral" | "accent" | "success" | "warning" | "danger" | "auto"',
        defaultValue: '"auto"',
        descriptionZh: "auto 模式按阈值自动变色。",
        descriptionEn: "Auto shifts color by threshold.",
      },
    ],
    renderDemo: (locale) => <MeterDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
        <ToneMeter value={42} max={100} tone="auto" size="sm" />
        <ToneMeter value={88} max={100} tone="auto" size="sm" />
      </div>
    ),
  },
  {
    slug: "spinner",
    name: "Spinner",
    nameZh: "加载指示器",
    exportName: "ToneSpinner",
    category: "data",
    registryItem: "spinner",
    keywords: ["loading", "busy", "loader", "加载中", "转圈"],
    code: `import { ToneSpinner } from "@/components/ui/spinner";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <ToneSpinner size="xs" />
      <ToneSpinner size="sm" />
      <ToneSpinner size="md" />
      <ToneSpinner size="lg" />
    </div>
  );
}`,
    props: [
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "指示器尺寸。",
        descriptionEn: "Spinner size.",
      },
      {
        name: "label",
        type: "string",
        descriptionZh: "屏幕阅读器无障碍提示。",
        descriptionEn: "Accessible status label.",
      },
    ],
    renderDemo: (locale) => <SpinnerDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex w-48 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
        <div className="flex items-center gap-2">
          <ToneSpinner locale={locale} size="sm" />
          <span className="text-[14px] font-medium text-[var(--tone-ink)]">Syncing…</span>
        </div>
        <span className="font-mono text-[13px] text-[var(--tone-ink-faint)]">87</span>
      </div>
    ),
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    nameZh: "骨架屏",
    exportName: "ToneSkeleton",
    category: "data",
    registryItem: "skeleton",
    keywords: ["placeholder", "shimmer", "loading", "骨架屏", "占位"],
    code: `import { ToneSkeleton } from "@/components/ui/skeleton";

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <ToneSkeleton className="h-10 w-10" rounded="full" />
      <div className="space-y-2">
        <ToneSkeleton className="h-3.5 w-32" />
        <ToneSkeleton className="h-3 w-24" />
      </div>
    </div>
  );
}`,
    props: [
      {
        name: "rounded",
        type: '"sm" | "md" | "lg" | "full"',
        defaultValue: '"md"',
        descriptionZh: "圆角规格。",
        descriptionEn: "Border radius scale.",
      },
      {
        name: "className",
        type: "string",
        descriptionZh: "控制占位块宽高尺寸。",
        descriptionEn: "Width and height utility classes.",
      },
    ],
    renderDemo: (locale) => <SkeletonDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-44 items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
        <ToneSkeleton className="h-8 w-8 shrink-0" rounded="full" />
        <div className="flex-1 space-y-1.5">
          <ToneSkeleton className="h-2.5 w-4/5" />
          <ToneSkeleton className="h-2 w-1/2" />
        </div>
      </div>
    ),
  },
  {
    slug: "empty-state",
    name: "Empty State",
    nameZh: "空状态",
    exportName: "ToneEmptyState",
    category: "data",
    registryItem: "empty-state",
    keywords: ["blank", "nodata", "illustration", "zero", "空态", "缺省页"],
    code: `import { ToneEmptyState } from "@/components/tone/empty-state";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneEmptyState
      illustration="search"
      title="No matching records"
      description="No events match the selected date range."
      action={<ToneButton size="sm" variant="outline">Clear filters</ToneButton>}
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "string",
        descriptionZh: "主提示标题。",
        descriptionEn: "Empty state heading.",
      },
      {
        name: "illustration",
        type: '"inbox" | "search" | "error" | "offline"',
        descriptionZh: "内置单色矢量插画。",
        descriptionEn: "Built-in monochrome illustration.",
      },
    ],
    renderDemo: (locale) => <EmptyStateDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-48 flex-col items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-3 text-center">
        <span className="flex h-7 w-7 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
          <Inbox className="h-4 w-4" />
        </span>
        <span className="text-[14px] font-medium text-[var(--tone-ink)]">No records</span>
        <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-2.5 py-0.5 text-[14px] text-[var(--tone-ink-secondary)]">
          Reset
        </span>
      </div>
    ),
  },
  {
    slug: "status-view",
    name: "Status View",
    nameZh: "状态页",
    exportName: "ToneStatusView",
    category: "data",
    registryItem: "status-view",
    keywords: ["404", "500", "offline", "error", "page", "异常页", "状态页"],
    code: `import { ToneStatusView } from "@/components/ui/status-view";

export function Example() {
  return (
    <ToneStatusView
      status="404"
      traceId="req_94f2a8c"
      primaryAction={{ label: "Retry", onClick: () => location.reload() }}
    />
  );
}`,
    props: [
      {
        name: "status",
        type: '"empty" | "404" | "403" | "500" | "offline" | "rate-limited"',
        descriptionZh: "预设异常类型。",
        descriptionEn: "Built-in status preset.",
      },
      {
        name: "traceId",
        type: "string",
        descriptionZh: "可选请求追踪号。",
        descriptionEn: "Optional request trace ID.",
      },
    ],
    renderDemo: (locale) => <StatusViewDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-52 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5">
        <div className="text-left">
          <div className="font-mono text-[15px] font-semibold text-[var(--tone-ink)]">404</div>
          <div className="font-mono text-[13px] text-[var(--tone-ink-faint)]">req_94f2a8c</div>
        </div>
        <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[14px] font-medium text-[var(--tone-ink)]">
          Retry
        </span>
      </div>
    ),
  },
  {
    slug: "progress-ring",
    name: "Progress Ring",
    nameZh: "环形进度条",
    exportName: "ToneProgressRing",
    category: "data",
    registryItem: "progress-ring",
    keywords: ["ring", "circle", "progress", "radial", "loader", "环形进度", "圆环"],
    code: `import { ToneProgressRing } from "@/components/ui/progress-ring";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <ToneProgressRing value={78} size="lg" tone="auto" showValue />
      <ToneProgressRing indeterminate size="md" tone="accent" />
    </div>
  );
}`,
    props: [
      {
        name: "value",
        type: "number",
        defaultValue: "0",
        descriptionZh: "当前进度数值（indeterminate 为 true 时忽略）。",
        descriptionEn: "Current progress value (ignored when indeterminate is true).",
      },
      {
        name: "max",
        type: "number",
        defaultValue: "100",
        descriptionZh: "进度最大值。",
        descriptionEn: "Maximum value.",
      },
      {
        name: "indeterminate",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "渲染连续旋转的不定态轨道。",
        descriptionEn: "Render continuous indeterminate orbit animation.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "比例尺寸档位（16 / 24 / 42 / 64px）。",
        descriptionEn: "Optical size preset (16 / 24 / 42 / 64px).",
      },
      {
        name: "tone",
        type: '"default" | "accent" | "success" | "warning" | "danger" | "auto"',
        defaultValue: '"default"',
        descriptionZh: "圆弧语义色；auto 根据阈值自动映射 danger / warning / success。",
        descriptionEn: "Semantic stroke tone; auto maps thresholds to danger/warning/success.",
      },
      {
        name: "showValue",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "在圆环中心显示等宽百分比读数。",
        descriptionEn: "Show centered percentage readout inside the ring.",
      },
    ],
    renderDemo: (locale) => <ProgressRingDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex items-center gap-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-2.5">
        <ToneProgressRing locale={locale} value={78} size="md" tone="auto" showValue />
        <div className="text-left text-[14px] font-semibold text-[var(--tone-ink)]">Health</div>
      </div>
    ),
  },
  {
    slug: "callout",
    name: "Callout",
    nameZh: "提示框",
    exportName: "ToneCallout",
    category: "data",
    registryItem: "callout",
    keywords: ["admonition", "note", "tip", "quote", "docs", "markdown", "标注框", "提示块"],
    code: `import { ToneCallout } from "@/components/ui/callout";

export function Example() {
  return (
    <ToneCallout variant="tip" title="Caching tip" collapsible>
      Pass ETag headers on polling endpoints to avoid transferring unchanged payloads.
    </ToneCallout>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"note" | "tip" | "important" | "warning" | "caution" | "quote"',
        defaultValue: '"note"',
        descriptionZh: "6 种知识库文档语义变体。",
        descriptionEn: "Six semantic editorial and knowledge-base variants.",
      },
      {
        name: "title",
        type: "React.ReactNode | null",
        descriptionZh: "标题文案，默认使用本地化变体名；传 null 隐藏标题行。",
        descriptionEn: "Heading text (defaults to localized variant label; null hides header).",
      },
      {
        name: "cite",
        type: "React.ReactNode",
        descriptionZh: "quote 变体底部的出处标注。",
        descriptionEn: "Optional citation attribution beneath quote content.",
      },
      {
        name: "collapsible",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "开启平滑折叠展开能力。",
        descriptionEn: "Enable collapsible disclosure behavior.",
      },
      {
        name: "open",
        type: "boolean",
        descriptionZh: "折叠模式下的受控展开状态。",
        descriptionEn: "Controlled open state when collapsible is enabled.",
      },
      {
        name: "action",
        type: "React.ReactNode",
        descriptionZh: "标题行右侧附加操作槽位。",
        descriptionEn: "Optional trailing action slot on the header row.",
      },
    ],
    renderDemo: (locale) => <CalloutDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 rounded-[var(--tone-radius-md)] border border-l-2 border-[var(--tone-info-border)] border-l-[var(--tone-info)] bg-[var(--tone-info-soft)] px-3 py-2.5 text-left">
        <div className="text-[14px] font-semibold text-[var(--tone-info-ink)]">Note</div>
        <div className="mt-0.5 text-[14px] text-[var(--tone-ink-secondary)]">
          Rate limits apply.
        </div>
      </div>
    ),
  },
];
