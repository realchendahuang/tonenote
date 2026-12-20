import { ToneAvatar } from "@registry/systems/brands/tone/modules/avatar";
import { ToneEmptyState } from "@registry/systems/brands/tone/modules/empty-state";
import { TONE_DURATIONS, TONE_EASE_OUT } from "@registry/systems/brands/tone/modules/motion-tokens";
import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneAlert, type ToneAlertTone } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneBanner, type ToneBannerTone } from "@registry/systems/brands/tone/modules/ui/banner";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  ToneCallout,
  type ToneCalloutTone,
} from "@registry/systems/brands/tone/modules/ui/callout";
import { ToneMeter } from "@registry/systems/brands/tone/modules/ui/meter";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneProgressRing } from "@registry/systems/brands/tone/modules/ui/progress-ring";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import {
  ToneSkeleton,
  ToneSkeletonRegion,
} from "@registry/systems/brands/tone/modules/ui/skeleton";
import { ToneSpinner } from "@registry/systems/brands/tone/modules/ui/spinner";
import { ToneStatusView } from "@registry/systems/brands/tone/modules/ui/status-view";
import { toneToast, ToneToaster } from "@registry/systems/brands/tone/modules/ui/toaster";
import { ToneToggle } from "@registry/systems/brands/tone/modules/ui/toggle";
import type { Locale } from "@tonenote/core";
import { AlertCircle, Check, Inbox, Info, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n";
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
            {t("发布更新至 46 个工作区", "Roll out update to 46 workspaces")}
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
            ? `${ALDER_METRICS.workspaceSyncBatch} / ${ALDER_METRICS.workspaceSyncBatch}`
            : `${Math.round((value / 100) * ALDER_METRICS.workspaceSyncBatch)} / ${ALDER_METRICS.workspaceSyncBatch}`}
        </span>
        <div className="inline-flex items-center gap-1.5">
          <ToneButton
            size="xs"
            variant="secondary"
            className="tone-tabular"
            onClick={() => setValue((v) => Math.max(0, v - 15))}
          >
            −15%
          </ToneButton>
          <ToneButton
            size="xs"
            variant="secondary"
            className="tone-tabular"
            onClick={() => setValue((v) => Math.min(100, v + 15))}
          >
            +15%
          </ToneButton>
          <ToneButton
            size="xs"
            variant="secondary"
            className="tone-tabular min-w-[4.5rem]"
            onClick={() => setValue(done ? 42 : 100)}
          >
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
        <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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

function AlertDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [restoreKey, setRestoreKey] = React.useState(0);
  const [undone, setUndone] = React.useState(false);

  const items: ReadonlyArray<{
    tone: ToneAlertTone;
    title: string;
    body: string;
    action?: React.ReactNode;
    dismissible?: boolean;
  }> = [
    {
      tone: "neutral",
      title: t("备注", "Neutral"),
      body: t("草稿将在 30 秒无输入后自动保存。", "Drafts save automatically after 30s idle."),
    },
    {
      tone: "info",
      title: t("信息", "Info"),
      body: t("设置保存后将在所有设备生效。", "Changes take effect across devices after saving."),
      dismissible: true,
    },
    {
      tone: "success",
      title: t("成功", "Success"),
      body: t("46 篇文档索引已完成校验。", "All 46 document indexes passed verification."),
    },
    {
      tone: "warning",
      title: t("警告", "Warning"),
      body: t("本月导出配额已达 85%。", "Monthly export quota has reached 85%."),
    },
    {
      tone: "destructive",
      title: t("危险", "Destructive"),
      body: undone
        ? t("已撤销归档，handbook-v3 恢复可用。", "Archive undone; handbook-v3 is active.")
        : t("已归档 handbook-v3，公开链接已暂停。", "handbook-v3 archived; public links paused."),
      action: (
        <ToneButton size="xs" variant="secondary" onClick={() => setUndone((v) => !v)}>
          {undone ? t("重新归档", "Archive") : t("撤销", "Undo")}
        </ToneButton>
      ),
    },
    {
      tone: "ai",
      title: t("智能建议", "AI"),
      body: t(
        "检测到 2 段跨文档术语不一致，可一键统一。",
        "Detected 2 inconsistent glossary terms across linked docs."
      ),
    },
  ];

  return (
    <div className="w-full max-w-md space-y-2.5">
      {items.map((item) => (
        <ToneAlert
          key={item.dismissible ? `${item.tone}-${restoreKey}` : item.tone}
          locale={locale}
          tone={item.tone}
          title={item.title}
          action={item.action}
          dismissible={item.dismissible}
        >
          {item.body}
        </ToneAlert>
      ))}
      <div className="flex justify-end pt-0.5">
        <ToneButton
          size="xs"
          variant="ghost"
          onClick={() => {
            setRestoreKey((k) => k + 1);
            setUndone(false);
          }}
        >
          {t("重置提示状态", "Reset alerts")}
        </ToneButton>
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
          {busy ? (
            <ToneSpinner size="sm" locale={locale} />
          ) : (
            <span
              aria-hidden="true"
              className="inline-flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-full bg-[var(--tone-bg-subtle)] text-[var(--tone-success-ink)]"
            >
              <Check className="h-3 w-3" strokeWidth={2} />
            </span>
          )}
          <div>
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {busy
                ? t("正在校验 46 篇文档索引签名…", "Verifying 46 document index checksums…")
                : t("队列空闲 · 等待触发", "Queue idle · Ready")}
            </div>
            <div className="tone-tabular mt-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              tonenote-sync · sha256
            </div>
          </div>
        </div>
        <ToneButton
          size="sm"
          variant="secondary"
          className="min-w-[6.25rem]"
          onClick={() => setBusy((v) => !v)}
        >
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
        <ToneSkeletonRegion
          loading={loading}
          delayMs={0}
          minDurationMs={0}
          fallback={
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <ToneSkeleton variant="circle" className="h-9 w-9" />
                <div className="min-w-0 flex-1 space-y-2">
                  <ToneSkeleton className="h-3.5 w-2/3" />
                  <ToneSkeleton className="h-2.5 w-2/5" />
                </div>
                <ToneSkeleton variant="pill" className="h-5 w-14" />
              </div>
              <ToneSkeleton variant="text" lines={2} />
            </div>
          }
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <ToneAvatar
                  name={tMeta(ALDER_MEMBERS[0].zh, ALDER_MEMBERS[0].en)}
                  size="md"
                  locale={locale}
                />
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
                "产品设计规范手册 v3.4 的排版校对与多语言索引校验已全部通过，可随时发布。",
                "Design Handbook v3.4 typography review and localization index checks passed for rollout."
              )}
            </p>
          </div>
        </ToneSkeletonRegion>
      </div>
    </div>
  );
}

function BannerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [tone, setTone] = React.useState<ToneBannerTone>("info");
  const [visible, setVisible] = React.useState(true);
  const [undone, setUndone] = React.useState(false);

  const tones: ReadonlyArray<{ id: ToneBannerTone; zh: string; en: string }> = [
    { id: "neutral", zh: "中性", en: "Neutral" },
    { id: "info", zh: "信息", en: "Info" },
    { id: "success", zh: "成功", en: "Success" },
    { id: "warning", zh: "警告", en: "Warning" },
    { id: "destructive", zh: "危险", en: "Destructive" },
    { id: "ai", zh: "AI", en: "AI" },
  ];

  const copyByTone: Record<
    Exclude<ToneBannerTone, "danger">,
    { title: string; body: string; actionLabel: string }
  > = {
    neutral: {
      title: t("维护窗口", "Maintenance window"),
      body: t(
        "周日 02:00–02:15 例行升级索引节点。",
        "Routine search index upgrade Sunday 02:00–02:15."
      ),
      actionLabel: t("查看详情", "Details"),
    },
    info: {
      title: t("版本更新可用", "Update available"),
      body: t(
        "v3.4 运行时已发布，支持按地域自动切换就近节点。",
        "v3.4 runtime is live with automatic region failover."
      ),
      actionLabel: t("撤销切换", "Undo"),
    },
    success: {
      title: t("发布已完成", "Release live"),
      body: t("46 篇手册页面均已通过构建校验。", "All 46 handbook pages passed build checks."),
      actionLabel: t("撤销", "Undo"),
    },
    warning: {
      title: t("配额提醒", "Quota notice"),
      body: t("本月 API 用量已达 85%。", "Monthly API usage reached 85%."),
      actionLabel: t("撤销任务", "Undo"),
    },
    destructive: {
      title: t("同步已暂停", "Sync paused"),
      body: t(
        "handbook-v3 存在未解决的合并冲突，暂停对外分发。",
        "handbook-v3 has unresolved conflicts; publishing paused."
      ),
      actionLabel: t("撤销暂停", "Undo"),
    },
    ai: {
      title: t("智能校对就绪", "AI review ready"),
      body: t(
        "已完成全部英文与日文译稿的术语一致性扫描。",
        "Glossary consistency scan finished across EN and JA drafts."
      ),
      actionLabel: t("撤销应用", "Undo"),
    },
  };

  const current = copyByTone[tone === "danger" ? "destructive" : tone];

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="tone-no-scrollbar max-w-full overflow-x-auto pb-0.5">
        <ToneSegmentedControl
          size="sm"
          value={tone}
          onChange={(next) => {
            setTone(next);
            setVisible(true);
            setUndone(false);
          }}
          ariaLabel={t("横幅语义", "Banner tone")}
          options={tones.map((item) => ({
            value: item.id,
            label: t(item.zh, item.en),
          }))}
        />
      </div>

      {visible ? (
        <ToneBanner
          key={tone}
          locale={locale}
          tone={tone}
          title={current.title}
          dismissible
          onDismiss={() => setVisible(false)}
          action={
            <ToneButton size="xs" variant="secondary" onClick={() => setUndone((v) => !v)}>
              {undone ? t("已撤销", "Undone") : current.actionLabel}
            </ToneButton>
          }
        >
          {undone
            ? t("操作已回滚至上一状态。", "Action reverted to previous state.")
            : current.body}
        </ToneBanner>
      ) : (
        <div className="flex justify-center py-2">
          <ToneButton variant="secondary" size="sm" onClick={() => setVisible(true)}>
            {t("重新显示横幅", "Restore banner")}
          </ToneButton>
        </div>
      )}
    </div>
  );
}

function ToasterDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  return (
    <ToneToaster position="bottom-right">
      <div className="flex flex-wrap items-center justify-center gap-2.5 py-6">
        <ToneButton
          variant="primary"
          size="md"
          onClick={() =>
            toneToast.success(t("配置已保存", "Settings saved"), {
              description: t("更改已同步至边缘节点", "Changes synced to edge nodes"),
            })
          }
        >
          {t("保存配置", "Save settings")}
        </ToneButton>
        <ToneButton
          variant="secondary"
          size="md"
          onClick={() =>
            toneToast({
              title: t("已移出 handbook-v3", "Removed handbook-v3"),
              tone: "neutral",
              action: {
                label: t("撤销", "Undo"),
                onClick: () => toneToast.info(t("已恢复 handbook-v3", "Restored handbook-v3")),
              },
            })
          }
        >
          {t("移出节点", "Remove node")}
        </ToneButton>
        <ToneButton
          variant="ghost"
          size="md"
          onClick={() =>
            toneToast.error(t("部署失败，请检查日志", "Deployment failed"), {
              action: {
                label: t("重试部署", "Retry deploy"),
                onClick: () => toneToast.info(t("已开始后台构建", "Build queued")),
              },
            })
          }
        >
          {t("模拟部署失败", "Simulate deploy failure")}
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
            { value: "offline", label: t("离线", "Offline") },
            { value: "rate-limited", label: t("已限流", "Rate limited") },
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
                ? t("检查同步状态...", "Checking sync...")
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
          value={
            indeterminate
              ? ("" as "28" | "62" | "78" | "100")
              : (String(value) as "28" | "62" | "78" | "100")
          }
          onChange={(next) => {
            setIndeterminate(false);
            setValue(Number(next));
          }}
          className={
            indeterminate
              ? "opacity-55 transition-opacity duration-[var(--tone-dur-micro)]"
              : "transition-opacity duration-[var(--tone-dur-micro)]"
          }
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
          className="min-w-[7.25rem]"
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

  const copyMap: Record<Exclude<ToneCalloutTone, "danger">, { body: string; cite?: string }> = {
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
    <div className="w-full max-w-lg space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="tone-no-scrollbar max-w-full overflow-x-auto pb-0.5">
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
        </div>

        <ToneToggle
          pressed={collapsible}
          onPressedChange={setCollapsible}
          variant="outline"
          size="sm"
        >
          {t("可折叠", "Collapsible")}
        </ToneToggle>
      </div>

      <ToneCallout
        tone={tone}
        collapsible={collapsible}
        cite={copyMap[tone === "danger" ? "destructive" : tone].cite}
        locale={locale}
      >
        {copyMap[tone === "danger" ? "destructive" : tone].body}
      </ToneCallout>
    </div>
  );
}

/* ── Live Stateful Thumbnails ── */

const ALERT_THUMB_TONES: readonly ToneAlertTone[] = [
  "info",
  "success",
  "warning",
  "destructive",
  "ai",
  "neutral",
];

function AlertThumbnail({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [idx, setIdx] = React.useState(0);
  const tone = ALERT_THUMB_TONES[idx] ?? "info";
  const titles: Record<Exclude<ToneAlertTone, "danger">, string> = {
    neutral: t("草稿", "Draft"),
    info: t("已同步", "Synced"),
    success: t("已通过", "Passed"),
    warning: t("配额", "Quota"),
    destructive: t("失败", "Failed"),
    ai: t("建议", "AI Note"),
  };

  return (
    <div className="w-56">
      <ToneAlert
        locale={locale}
        tone={tone}
        title={titles[tone === "danger" ? "destructive" : tone]}
        action={
          <ToneButton
            size="xs"
            variant="secondary"
            onClick={() => setIdx((i) => (i + 1) % ALERT_THUMB_TONES.length)}
          >
            {t("切换", "Next")}
          </ToneButton>
        }
      >
        {t("46 篇索引状态更新。", "46 indexes checked.")}
      </ToneAlert>
    </div>
  );
}

function BannerThumbnail({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [visible, setVisible] = React.useState(true);
  const [undone, setUndone] = React.useState(false);

  if (!visible) {
    return (
      <ToneButton size="sm" variant="secondary" onClick={() => setVisible(true)}>
        {t("恢复横幅", "Restore banner")}
      </ToneButton>
    );
  }

  return (
    <div className="w-56">
      <ToneBanner
        locale={locale}
        tone="warning"
        title={undone ? t("已撤销", "Undone") : t("配额 85%", "Quota 85%")}
        dismissible
        onDismiss={() => setVisible(false)}
        action={
          <ToneButton size="xs" variant="ghost" onClick={() => setUndone((v) => !v)}>
            {undone ? t("重置", "Reset") : t("撤销", "Undo")}
          </ToneButton>
        }
      />
    </div>
  );
}

function ToasterThumbnail({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const motionMode = useToneMotionMode();
  const [toast, setToast] = React.useState<{
    id: number;
    tone: "success" | "info" | "destructive";
  } | null>({ id: 1, tone: "success" });

  const tones = ["success", "info", "destructive"] as const;
  const labels = {
    success: t("策略已保存", "Policy saved"),
    info: t("已加入同步队列", "Sync queued"),
    destructive: t("同步重试失败", "Sync failed"),
  };

  const triggerNext = () => {
    setToast((prev) => {
      const nextId = (prev?.id ?? 0) + 1;
      const nextTone = tones[nextId % tones.length] ?? "success";
      return { id: nextId, tone: nextTone };
    });
  };

  return (
    <div className="flex w-52 flex-col items-center gap-2">
      <div className="flex h-10 w-full items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {toast ? (
            <motion.div
              key={toast.id}
              initial={motionMode === "normal" ? { opacity: 0, y: 6, scale: 0.97 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={motionMode === "normal" ? { opacity: 0, y: -4, scale: 0.97 } : { opacity: 0 }}
              transition={{ duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT }}
              role="status"
              className="flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:calc(13px*var(--tone-font-scale,1))]"
            >
              <span className="flex min-w-0 items-center gap-2">
                {toast.tone === "success" ? (
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-[var(--tone-success-ink)]"
                    strokeWidth={1.75}
                  />
                ) : toast.tone === "destructive" ? (
                  <AlertCircle
                    className="h-3.5 w-3.5 shrink-0 text-[var(--tone-danger)]"
                    strokeWidth={1.75}
                  />
                ) : (
                  <Info
                    className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-secondary)]"
                    strokeWidth={1.75}
                  />
                )}
                <span className="truncate font-medium text-[var(--tone-ink)]">
                  {labels[toast.tone]}
                </span>
              </span>
              <button
                type="button"
                aria-label={t("关闭通知", "Dismiss toast")}
                onClick={() => setToast(null)}
                className="tone-focus inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X className="h-3 w-3" strokeWidth={1.75} />
              </button>
            </motion.div>
          ) : (
            <span className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("暂无弹出通知", "No active toast")}
            </span>
          )}
        </AnimatePresence>
      </div>
      <ToneButton size="xs" variant="secondary" onClick={triggerNext}>
        {t("触发提示", "Trigger toast")}
      </ToneButton>
    </div>
  );
}

function ProgressThumbnail({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [value, setValue] = React.useState(68);
  return (
    <div className="w-48 space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
      <ToneProgress
        value={value}
        tone={value >= 100 ? "success" : "accent"}
        label={t("同步", "Sync")}
        showValue
        size="sm"
      />
      <div className="flex items-center justify-end gap-1">
        <ToneButton
          size="xs"
          variant="secondary"
          aria-label={t("减少进度", "Decrease progress")}
          disabled={value <= 0}
          onClick={() => setValue((v) => Math.max(0, v - 16))}
        >
          −
        </ToneButton>
        <ToneButton
          size="xs"
          variant="secondary"
          aria-label={t("增加进度", "Increase progress")}
          disabled={value >= 100}
          onClick={() => setValue((v) => Math.min(100, v + 16))}
        >
          +
        </ToneButton>
      </div>
    </div>
  );
}

function MeterThumbnail({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [value, setValue] = React.useState(72);
  return (
    <div className="w-48 space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
      <ToneMeter
        value={value}
        max={100}
        tone="usage"
        size="sm"
        label={t("配额", "Quota")}
        showValue
      />
      <div className="flex items-center justify-between gap-1">
        {([34, 72, 92] as const).map((preset) => (
          <button
            key={preset}
            type="button"
            aria-pressed={value === preset}
            onClick={() => setValue(preset)}
            className={[
              "tone-focus tone-tabular flex-1 cursor-pointer rounded-[var(--tone-radius-sm)] py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] transition-colors duration-[var(--tone-dur-micro)]",
              value === preset
                ? "bg-[var(--tone-bg-selected)] font-semibold text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            {preset}%
          </button>
        ))}
      </div>
    </div>
  );
}

function SpinnerThumbnail({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [busy, setBusy] = React.useState(true);
  return (
    <button
      type="button"
      aria-pressed={busy}
      onClick={() => setBusy((v) => !v)}
      className="tone-focus flex w-48 cursor-pointer items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
    >
      <span className="flex items-center gap-2">
        {busy ? (
          <ToneSpinner locale={locale} size="sm" />
        ) : (
          <span
            aria-hidden="true"
            className="inline-flex h-[14px] w-[14px] items-center justify-center rounded-full bg-[var(--tone-bg-subtle)] text-[var(--tone-success-ink)]"
          >
            <Check className="h-3 w-3" strokeWidth={2} />
          </span>
        )}
        <span className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {busy ? t("同步中…", "Syncing…") : t("已暂停", "Paused")}
        </span>
      </span>
      <span className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        {busy ? t("暂停", "Pause") : t("继续", "Start")}
      </span>
    </button>
  );
}

function SkeletonThumbnail({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const tMeta = useLocaleCopy("components-meta", locale);
  const [loading, setLoading] = React.useState(true);

  return (
    <button
      type="button"
      aria-pressed={!loading}
      onClick={() => setLoading((v) => !v)}
      className="tone-focus flex w-48 cursor-pointer items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
    >
      {loading ? (
        <>
          <ToneSkeleton variant="circle" className="h-8 w-8 shrink-0" />
          <div className="flex-1 space-y-1.5">
            <ToneSkeleton className="h-2.5 w-4/5" />
            <ToneSkeleton className="h-2 w-1/2" />
          </div>
        </>
      ) : (
        <>
          <ToneAvatar
            name={tMeta(ALDER_MEMBERS[0].zh, ALDER_MEMBERS[0].en)}
            size="sm"
            locale={locale}
          />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {tMeta(ALDER_MEMBERS[0].zh, ALDER_MEMBERS[0].en)}
            </div>
            <div className="truncate text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("已加载 · 点击重置", "Loaded · Reset")}
            </div>
          </div>
        </>
      )}
    </button>
  );
}

function EmptyStateThumbnail({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [restored, setRestored] = React.useState(false);

  return (
    <div className="tone-empty-well flex w-48 flex-col items-center gap-2 rounded-[var(--tone-radius-lg)] px-3 py-3 text-center">
      {restored ? (
        <Check className="h-4 w-4 text-[var(--tone-success-ink)]" strokeWidth={1.75} />
      ) : (
        <Inbox className="h-4 w-4 text-[var(--tone-ink-muted)]" strokeWidth={1.5} />
      )}
      <span className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
        {restored ? t("已恢复 3 条记录", "3 records restored") : t("暂无记录", "No records")}
      </span>
      <ToneButton size="xs" variant="secondary" onClick={() => setRestored((v) => !v)}>
        {restored ? t("清空", "Clear") : t("重置", "Reset")}
      </ToneButton>
    </div>
  );
}

function StatusViewThumbnail({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [retries, setRetries] = React.useState(0);
  return (
    <div className="tone-empty-well flex w-52 items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] px-3.5 py-2.5">
      <div className="text-start">
        <div className="tone-tabular font-mono text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          404
        </div>
        <div className="tone-tabular font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {retries > 0 ? `retry #${retries}` : "req_94f2a8c"}
        </div>
      </div>
      <ToneButton size="xs" variant="secondary" onClick={() => setRetries((n) => n + 1)}>
        {t("重试", "Retry")}
      </ToneButton>
    </div>
  );
}

const RING_THUMB_STEPS = [28, 53, 78, 100] as const;

function ProgressRingThumbnail({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [idx, setIdx] = React.useState(2);
  const value = RING_THUMB_STEPS[idx] ?? 78;

  return (
    <div className="flex items-center gap-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2">
      <ToneProgressRing locale={locale} value={value} size="md" tone="completion" showValue />
      <div className="space-y-1 text-start">
        <div className="text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          {t("健康度", "Health")}
        </div>
        <ToneButton
          size="xs"
          variant="secondary"
          onClick={() => setIdx((i) => (i + 1) % RING_THUMB_STEPS.length)}
        >
          {value === 100 ? t("重置", "Reset") : "+25%"}
        </ToneButton>
      </div>
    </div>
  );
}

function CalloutThumbnail({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [idx, setIdx] = React.useState(0);
  const tone = ALERT_THUMB_TONES[idx] ?? "info";

  return (
    <div className="w-56 text-start">
      <ToneCallout
        locale={locale}
        tone={tone}
        collapsible
        defaultOpen
        action={
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIdx((i) => (i + 1) % ALERT_THUMB_TONES.length);
            }}
            className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            {t("切换", "Next")}
          </button>
        }
      >
        {t("受速率限制保护。", "Rate limits apply.")}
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
    renderDemo: (locale) => <AlertDemo locale={locale} />,
    renderThumbnail: (locale) => <AlertThumbnail locale={locale} />,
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
    renderThumbnail: (locale) => <BannerThumbnail locale={locale} />,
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
    renderThumbnail: (locale) => <ToasterThumbnail locale={locale} />,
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
    renderThumbnail: (locale) => <ProgressThumbnail locale={locale} />,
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
    renderThumbnail: (locale) => <MeterThumbnail locale={locale} />,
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
    renderThumbnail: (locale) => <SpinnerThumbnail locale={locale} />,
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    nameZh: "骨架屏",
    exportName: "ToneSkeleton",
    category: "data",
    registryItem: "skeleton",
    keywords: ["placeholder", "shimmer", "loading", "骨架屏", "占位"],
    code: `import { ToneSkeleton, ToneSkeletonRegion } from "@/components/ui/skeleton";

export function Example({ loading }: { loading: boolean }) {
  return (
    <ToneSkeletonRegion
      loading={loading}
      delayMs={200}
      minDurationMs={300}
      fallback={
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <ToneSkeleton variant="circle" className="h-9 w-9" />
            <div className="min-w-0 flex-1 space-y-2">
              <ToneSkeleton className="h-3.5 w-2/3" />
              <ToneSkeleton className="h-2.5 w-2/5" />
            </div>
            <ToneSkeleton variant="pill" className="h-5 w-14" />
          </div>
          <ToneSkeleton variant="text" lines={2} />
        </div>
      }
    >
      {/* Loaded content */}
    </ToneSkeletonRegion>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"default" | "text" | "circle" | "pill"',
        defaultValue: '"default"',
        descriptionZh: "占位形态变体（text 渲染带错落波峰的多行骨架）。",
        descriptionEn: "Placeholder shape variant (text renders staggered multi-line bars).",
      },
      {
        name: "rounded",
        type: '"sm" | "md" | "lg" | "full"',
        defaultValue: '"md"',
        descriptionZh: "圆角规格。",
        descriptionEn: "Border radius scale.",
      },
      {
        name: "lines",
        type: "number",
        defaultValue: "3",
        descriptionZh: "text 变体下的占位行数（1–8）。",
        descriptionEn: "Number of lines when variant is text (1–8).",
      },
      {
        name: "className",
        type: "string",
        descriptionZh: "控制占位块宽高尺寸。",
        descriptionEn: "Width and height utility classes.",
      },
      {
        name: "delayMs",
        type: "number",
        defaultValue: "200",
        descriptionZh: "ToneSkeletonRegion / useToneDelayedLoading 延迟显示阈值（毫秒）。",
        descriptionEn:
          "Delay before showing the skeleton in ToneSkeletonRegion / useToneDelayedLoading (ms).",
      },
      {
        name: "minDurationMs",
        type: "number",
        defaultValue: "300",
        descriptionZh: "骨架显示后的最短停留时长，避免快速切换闪烁（毫秒）。",
        descriptionEn: "Minimum visible duration once shown to prevent flicker (ms).",
      },
    ],
    renderDemo: (locale) => <SkeletonDemo locale={locale} />,
    renderThumbnail: (locale) => <SkeletonThumbnail locale={locale} />,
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
    renderThumbnail: (locale) => <EmptyStateThumbnail locale={locale} />,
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
    renderThumbnail: (locale) => <StatusViewThumbnail locale={locale} />,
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
    renderThumbnail: (locale) => <ProgressRingThumbnail locale={locale} />,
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
    renderThumbnail: (locale) => <CalloutThumbnail locale={locale} />,
  },
];
