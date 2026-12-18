import { ToneEmptyState } from "@registry/systems/brands/tone/modules/empty-state";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneBanner } from "@registry/systems/brands/tone/modules/ui/banner";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  ToneCallout,
  type ToneCalloutTone,
} from "@registry/systems/brands/tone/modules/ui/callout";
import { ToneMeter } from "@registry/systems/brands/tone/modules/ui/meter";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneProgressRing } from "@registry/systems/brands/tone/modules/ui/progress-ring";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSkeleton } from "@registry/systems/brands/tone/modules/ui/skeleton";
import { ToneSpinner } from "@registry/systems/brands/tone/modules/ui/spinner";
import { ToneStatusView } from "@registry/systems/brands/tone/modules/ui/status-view";
import { toneToast, ToneToaster } from "@registry/systems/brands/tone/modules/ui/toaster";
import { ToneToggle } from "@registry/systems/brands/tone/modules/ui/toggle";
import type { Locale } from "@tonenote/core";
import { Check, Inbox } from "lucide-react";
import * as React from "react";
import { resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import { ALDER_BRAND, ALDER_MEMBERS, ALDER_METRICS, ALDER_TIMESTAMPS } from "./demo-universe";
import type { ComponentDocEntry } from "./types";

function ProgressDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [value, setValue] = React.useState(68);
  const done = value >= 100;

  return (
    <div className="w-full max-w-md rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            {t("下发逆变器固件至 46 座场站", "Roll out firmware to 46 stations")}
          </div>
          <div className="mt-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {ALDER_BRAND.subdomain} · v{ALDER_BRAND.releaseVersion}
          </div>
        </div>
        <ToneBadge tone={done ? "success" : "info"}>
          {done ? t("已完成", "Complete") : t("进行中", "Running")}
        </ToneBadge>
      </div>
      <div className="space-y-3">
        <ToneProgress
          value={value}
          tone={done ? "success" : "accent"}
          label={t("总进度", "Overall")}
          showValue
        />
        <ToneProgress
          value={Math.min(100, Math.round(value * 1.15))}
          tone="neutral"
          label={t("签名与健康核验", "Signature verification")}
          size="sm"
          showValue
        />
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3">
        <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {value === 100
            ? `${ALDER_METRICS.fleetSyncBatch} / ${ALDER_METRICS.fleetSyncBatch}`
            : `${Math.round((value / 100) * ALDER_METRICS.fleetSyncBatch)} / ${ALDER_METRICS.fleetSyncBatch}`}
        </span>
        <div className="inline-flex items-center gap-1.5">
          <ToneButton
            size="xs"
            variant="secondary"
            onClick={() => setValue((v) => Math.max(0, v - 15))}
          >
            -15%
          </ToneButton>
          <ToneButton
            size="xs"
            variant="secondary"
            onClick={() => setValue((v) => Math.min(100, v + 15))}
          >
            +15%
          </ToneButton>
          <ToneButton size="xs" variant="secondary" onClick={() => setValue(done ? 42 : 100)}>
            {done ? t("重置", "Reset") : "100%"}
          </ToneButton>
        </div>
      </div>
    </div>
  );
}

function MeterDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [usage, setUsage] = React.useState(68);
  const presets = [
    { value: 34, label: t("正常 34%", "Healthy 34%") },
    { value: 72, label: t("预警 72%", "Elevated 72%") },
    { value: 92, label: t("临限 92%", "Critical 92%") },
  ] as const;

  return (
    <div className="w-full max-w-md rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          {t("节点资源配额", "Node Resource Quota")}
        </span>
        <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {usage} / 100 GB
        </span>
      </div>
      <div className="space-y-3">
        <ToneMeter
          value={usage}
          max={100}
          tone="usage"
          label={t("持久化存储", "Persistent volume")}
          showValue
        />
        <ToneMeter
          value={42}
          max={100}
          tone="usage"
          size="sm"
          label={t("构建缓存卷", "Build cache")}
          showValue
        />
      </div>
      <div className="mt-4 flex justify-center">
        <ToneSegmentedControl
          size="sm"
          value={String(usage) as "34" | "72" | "92"}
          onChange={(next) => setUsage(Number(next))}
          ariaLabel={t("资源用量预设", "Usage presets")}
          options={presets.map((preset) => ({
            value: String(preset.value) as "34" | "72" | "92",
            label: preset.label,
          }))}
        />
      </div>
    </div>
  );
}

function SpinnerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [busy, setBusy] = React.useState(true);

  return (
    <div className="w-full max-w-md space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ToneSpinner size="sm" locale={locale} />
          <div>
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {busy
                ? t("正在校验 46 座场站遥测签名…", "Verifying 46 station telemetry checksums…")
                : t("队列空闲 · 等待触发", "Queue idle · Ready")}
            </div>
            <div className="tone-tabular mt-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              aldergrid-ingest · sha256
            </div>
          </div>
        </div>
        <ToneButton size="sm" variant="secondary" onClick={() => setBusy((v) => !v)}>
          {busy ? (
            <span className="inline-flex items-center gap-1.5">
              <ToneSpinner size="xs" locale={locale} />
              <span>{t("同步中", "Syncing")}</span>
            </span>
          ) : (
            t("开始同步", "Sync now")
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
            <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {sz}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkeletonDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const tMeta = useLocaleCopy("components-meta", locale);
  const [loading, setLoading] = React.useState(true);

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex justify-center">
        <ToneSegmentedControl
          size="sm"
          value={loading ? "loading" : "loaded"}
          onChange={(next) => setLoading(next === "loading")}
          ariaLabel={t("骨架屏状态", "Skeleton state")}
          options={[
            { value: "loading", label: t("骨架加载态", "Loading") },
            { value: "loaded", label: t("已就绪内容", "Loaded") },
          ]}
        />
      </div>
      <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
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
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)] [corner-shape:round]">
                  SZ
                </span>
                <div>
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {tMeta(ALDER_MEMBERS[0].zh, ALDER_MEMBERS[0].en)}
                  </div>
                  <div className="tone-tabular mt-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    v{ALDER_BRAND.releaseVersion} ·{" "}
                    {tMeta(ALDER_TIMESTAMPS.todayMorning.zh, ALDER_TIMESTAMPS.todayMorning.en)}
                  </div>
                </div>
              </div>
              <ToneBadge tone="success">{t("已通过", "Ready")}</ToneBadge>
            </div>
            <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t(
                "格尔木 B3 低温充电倍率校准与 PCS 限幅检查已全部通过，可按窗下发。",
                "Golmud B3 sub-zero charge curve and PCS limit checks passed for rollout."
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function BannerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [visible, setVisible] = React.useState(true);
  if (!visible) {
    return (
      <ToneButton variant="secondary" size="sm" onClick={() => setVisible(true)}>
        {t("重新显示横幅", "Restore banner")}
      </ToneButton>
    );
  }
  return (
    <div className="w-full max-w-lg space-y-2.5">
      <ToneBanner
        locale={locale}
        tone="info"
        title={t("版本更新可用", "Update available")}
        dismissible
        onDismiss={() => setVisible(false)}
      >
        {t(
          "v2.4 运行时已发布，支持按地域自动切换就近节点。",
          "v2.4 runtime is live with automatic region failover."
        )}
      </ToneBanner>
      <ToneBanner locale={locale} tone="warning" title={t("配额提醒", "Quota notice")}>
        {t("本月 API 用量已达 85%。", "Monthly API usage reached 85%.")}
      </ToneBanner>
    </div>
  );
}

function ToasterDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  return (
    <ToneToaster position="bottom-right">
      <div className="flex flex-wrap items-center justify-center gap-2.5 py-6">
        <ToneButton
          variant="secondary"
          className="h-10 px-5"
          onClick={() =>
            toneToast.success(t("配置已保存", "Settings saved"), {
              description: t("更改已同步至边缘节点", "Changes synced to edge nodes"),
            })
          }
        >
          {t("触发通知", "Show toast")}
        </ToneButton>
        <ToneButton
          variant="accent"
          className="h-10 px-5"
          onClick={() => toneToast.info(t("已开始后台构建", "Build queued"))}
        >
          {t("信息提示", "Info")}
        </ToneButton>
        <ToneButton
          variant="destructive"
          className="h-10 px-5"
          onClick={() => toneToast.error(t("部署失败，请检查日志", "Deployment failed"))}
        >
          {t("错误警告", "Error")}
        </ToneButton>
      </div>
    </ToneToaster>
  );
}

function EmptyStateDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [resetCount, setResetCount] = React.useState(0);
  return (
    <ToneEmptyState
      illustration="search"
      title={t("暂无匹配记录", "No matching records")}
      description={
        resetCount > 0
          ? t("已重置筛选条件（第 {resetCount} 次）", "Filters reset ({resetCount}x)", {
              resetCount,
            })
          : t(
              "当前工作区与时间范围内没有匹配的日志记录。",
              "No logs match the selected workspace and time window."
            )
      }
      action={
        <ToneButton size="sm" variant="secondary" onClick={() => setResetCount((c) => c + 1)}>
          {t("清空筛选", "Clear filters")}
        </ToneButton>
      }
    />
  );
}

function StatusViewDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [status, setStatus] = React.useState<"404" | "500" | "offline" | "rate-limited">("404");
  const [retries, setRetries] = React.useState(0);
  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex justify-center">
        <ToneSegmentedControl
          size="sm"
          value={status}
          onChange={(next) => {
            setStatus(next);
            setRetries(0);
          }}
          ariaLabel={t("状态类型", "Status kind")}
          options={[
            { value: "404", label: "404" },
            { value: "500", label: "500" },
            { value: "offline", label: "offline" },
            { value: "rate-limited", label: "rate-limited" },
          ]}
        />
      </div>
      <ToneStatusView
        status={status}
        traceId={retries > 0 ? `req_94f2a8c · retry #${retries}` : "req_94f2a8c"}
        primaryAction={{
          label: t("重试请求", "Retry"),
          onClick: () => setRetries((n) => n + 1),
        }}
        locale={locale}
      />
    </div>
  );
}

function ProgressRingDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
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
            tone="completion"
            showValue
            locale={locale}
          />
          <div>
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("节点健康评分", "Node health score")}
            </div>
            <div className="tone-tabular mt-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {indeterminate
                ? t("轮询采样中...", "Polling telemetry...")
                : value >= 75
                  ? t("状态正常 · ≥ 75%", "Healthy · ≥ 75%")
                  : value >= 40
                    ? t("关注阈值 · 40–74%", "Elevated · 40–74%")
                    : t("告警阈值 · < 40%", "Critical · < 40%")}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ToneProgressRing locale={locale} value={value} size="sm" tone="accent" />
          <ToneProgressRing locale={locale} value={value} size="xs" tone="neutral" />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
        <ToneSegmentedControl
          size="sm"
          value={String(value) as "28" | "62" | "78" | "100"}
          onChange={(next) => {
            setIndeterminate(false);
            setValue(Number(next));
          }}
          ariaLabel={t("环形进度预设", "Ring progress presets")}
          options={[
            { value: "28", label: "28%" },
            { value: "62", label: "62%" },
            { value: "78", label: "78%" },
            { value: "100", label: "100%" },
          ]}
        />

        <ToneButton
          size="sm"
          variant={indeterminate ? "primary" : "secondary"}
          onClick={() => setIndeterminate((v) => !v)}
        >
          {indeterminate ? t("切回确定进度", "Determinate") : t("不定态", "Indeterminate")}
        </ToneButton>
      </div>
    </div>
  );
}

function CalloutDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [tone, setTone] = React.useState<ToneCalloutTone>("info");
  const [collapsible, setCollapsible] = React.useState(false);

  const tones: ReadonlyArray<{ id: ToneCalloutTone; en: string; zh: string }> = [
    { id: "neutral", en: "Neutral", zh: "中性" },
    { id: "info", en: "Info", zh: "信息" },
    { id: "success", en: "Success", zh: "成功" },
    { id: "warning", en: "Warning", zh: "警告" },
    { id: "destructive", en: "Destructive", zh: "危险" },
    { id: "ai", en: "AI", zh: "AI" },
  ];

  const copyMap: Record<ToneCalloutTone, { body: string; cite?: string }> = {
    neutral: {
      body: t(
        "只有可量化的延迟才适合写入 SLO，其余假设都需要基准测试验证。",
        "Only measurable latency belongs in an SLO; everything else is an unverified assumption."
      ),
      cite: "Release Runbook · v2.4",
    },
    info: {
      body: t(
        "节点下线期间将保留现有连接最多 30 秒，确保正在进行的请求平稳完成。",
        "Edge nodes retain active connections for up to 30 seconds during regional drain."
      ),
    },
    success: {
      body: t(
        "对高频轮询接口传入 ETag 请求头，数据未变更时直接返回 304 以节省带宽。",
        "Send ETag headers on polling endpoints to receive lightweight 304 responses when unchanged."
      ),
    },
    warning: {
      body: t(
        "单工作区请求速率超过每分钟 1,200 次时将触发限流，并返回 Retry-After 响应头。",
        "Workspaces exceeding 1,200 requests per minute receive HTTP 429 with a Retry-After header."
      ),
    },
    destructive: {
      body: t(
        "吊销生产环境的访问令牌会立即断开在线客户端连接，请提前轮换备用令牌。",
        "Revoking a production key disconnects active clients immediately; rotate backup keys first."
      ),
    },
    ai: {
      body: t(
        "语义检索与推理摘要已自动接入当前知识库索引，可按段落引用原始文档。",
        "Semantic retrieval and generated summaries are linked to the live workspace index."
      ),
    },
  };

  return (
    <div className="w-full max-w-lg rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2.5">
        <ToneSegmentedControl
          size="sm"
          value={tone}
          onChange={setTone}
          ariaLabel={t("提示框语义", "Callout tone")}
          options={tones.map((item) => ({
            value: item.id,
            label: t(item.zh, item.en),
          }))}
        />

        <ToneToggle
          pressed={collapsible}
          onPressedChange={setCollapsible}
          variant="outline"
          size="sm"
        >
          {t("可折叠", "Collapsible")}
        </ToneToggle>
      </div>

      <ToneCallout tone={tone} collapsible={collapsible} cite={copyMap[tone].cite} locale={locale}>
        {copyMap[tone].body}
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
        type: '"neutral" | "info" | "success" | "warning" | "destructive" | "ai"',
        defaultValue: '"neutral"',
        descriptionZh: "6 种统一提示语义色调（与 ToneCallout / ToneBanner 对齐）。",
        descriptionEn:
          "Six unified feedback semantic tones shared with ToneCallout and ToneBanner.",
      },
      { name: "title", type: "string", descriptionZh: "提示标题。", descriptionEn: "Alert title." },
    ],
    renderDemo: (locale) => {
      const t = (zh: string, en: string) => resolveLocaleCopy(locale, "components-data", zh, en);
      return (
        <div className="w-full max-w-md space-y-3">
          <ToneAlert locale={locale} tone="info" title={t("提示", "Info")}>
            {t("设置保存后立即生效。", "Changes take effect after saving.")}
          </ToneAlert>
          <ToneAlert locale={locale} tone="warning" title={t("注意", "Warning")}>
            {t("此操作不可撤销。", "This action cannot be undone.")}
          </ToneAlert>
        </div>
      );
    },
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
        type: '"neutral" | "info" | "success" | "warning" | "destructive" | "ai"',
        defaultValue: '"neutral"',
        descriptionZh: "6 种统一语义色调。",
        descriptionEn: "Six unified semantic tones.",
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
      <div className="flex w-48 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
        <span className="font-medium">Quota at 85%</span>
        <span className="text-[var(--tone-ink-muted)]">×</span>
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
      <div className="flex w-48 items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <span className="flex items-center gap-2">
          <Check className="h-3.5 w-3.5 text-[var(--tone-success-ink)]" strokeWidth={1.5} />
          <span className="font-medium text-[var(--tone-ink)]">Policy saved</span>
        </span>
        <span className="text-[var(--tone-ink-muted)]">×</span>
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
  return <ToneProgress value={68} tone="neutral" label="Sync" showValue />;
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
        type: '"neutral" | "accent" | "info" | "success" | "warning" | "destructive" | "ai"',
        defaultValue: '"neutral"',
        descriptionZh: "7 种统一进度条语义色调。",
        descriptionEn: "Seven unified semantic progress tones.",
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
      <ToneMeter value={42} max={100} tone="usage" label="Memory" showValue />
      <ToneMeter value={88} max={100} tone="usage" label="Disk quota" showValue />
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
        type: '"neutral" | "accent" | "info" | "success" | "warning" | "destructive" | "ai" | "usage" | "completion"',
        defaultValue: '"neutral"',
        descriptionZh: "usage 为高红低绿资源占用阈值；completion 为高绿低红完成度阈值。",
        descriptionEn:
          "usage maps high utilization to warning/destructive; completion maps high progress to success.",
      },
    ],
    renderDemo: (locale) => <MeterDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
        <ToneMeter value={42} max={100} tone="usage" size="sm" />
        <ToneMeter value={88} max={100} tone="usage" size="sm" />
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
          <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            Syncing…
          </span>
        </div>
        <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          87
        </span>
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
      action={<ToneButton size="sm" variant="secondary">Clear filters</ToneButton>}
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
      <div className="tone-empty-well flex w-48 flex-col items-center gap-2 rounded-[var(--tone-radius-lg)] px-3 py-3 text-center">
        <span className="flex h-7 w-7 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]">
          <Inbox className="h-4 w-4" />
        </span>
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          No records
        </span>
        <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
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
      <div className="tone-empty-well flex w-52 items-center justify-between rounded-[var(--tone-radius-lg)] px-3.5 py-2.5">
        <div className="text-left">
          <div className="font-mono text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            404
          </div>
          <div className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            req_94f2a8c
          </div>
        </div>
        <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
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
      <ToneProgressRing value={78} size="lg" tone="completion" showValue />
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
        type: '"neutral" | "accent" | "info" | "success" | "warning" | "destructive" | "ai" | "completion" | "usage"',
        defaultValue: '"neutral"',
        descriptionZh: "圆弧语义色；completion 为高绿低红，usage 为高红低绿。",
        descriptionEn:
          "Semantic stroke tone; completion maps high values to success, usage maps high values to destructive.",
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
        <ToneProgressRing locale={locale} value={78} size="md" tone="completion" showValue />
        <div className="text-left text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          Health
        </div>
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
    keywords: ["admonition", "info", "docs", "markdown", "标注框", "提示块"],
    code: `import { ToneCallout } from "@/components/ui/callout";

export function Example() {
  return (
    <ToneCallout tone="info" title="Caching tip" collapsible>
      Pass ETag headers on polling endpoints to avoid transferring unchanged payloads.
    </ToneCallout>
  );
}`,
    props: [
      {
        name: "tone",
        type: '"neutral" | "info" | "success" | "warning" | "destructive" | "ai"',
        defaultValue: '"neutral"',
        descriptionZh:
          "6 种统一提示语义（与 ToneAlert 共享 .tone-alert-surface 纯净软底与 1px 柔边）。",
        descriptionEn:
          "Six unified semantic tones sharing .tone-alert-surface Archival Soft Tint with ToneAlert.",
      },
      {
        name: "title",
        type: "React.ReactNode | null",
        descriptionZh: "标题文案，默认使用本地化语义名；传 null 隐藏标题行。",
        descriptionEn: "Heading text (defaults to localized tone label; null hides header).",
      },
      {
        name: "cite",
        type: "React.ReactNode",
        descriptionZh: "底部可选出处标注。",
        descriptionEn: "Optional citation attribution beneath callout content.",
      },
      {
        name: "collapsible",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "开启零回流平滑折叠展开能力。",
        descriptionEn: "Enable zero-reflow collapsible disclosure behavior.",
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
    renderThumbnail: (locale) => (
      <div className="w-52 text-left">
        <ToneCallout
          locale={locale}
          tone="info"
          title={resolveLocaleCopy(locale, "components-data", "信息", "Info")}
        >
          {resolveLocaleCopy(locale, "components-data", "受速率限制保护。", "Rate limits apply.")}
        </ToneCallout>
      </div>
    ),
  },
];
