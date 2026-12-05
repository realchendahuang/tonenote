import {
  ToneAlert,
  ToneBadge,
  ToneBanner,
  ToneButton,
  ToneEmptyState,
  ToneMeter,
  ToneProgress,
  ToneSkeleton,
  ToneSpinner,
  ToneStatusView,
  ToneToaster,
  toneToast,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import { Inbox } from "lucide-react";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

function ProgressDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [value, setValue] = React.useState(68);
  const done = value >= 100;

  return (
    <div className="w-full max-w-md rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <div className="text-xs font-semibold text-[var(--tone-ink)]">
            {isZh ? "构建并同步注册表产物" : "Build & sync registry bundle"}
          </div>
          <div className="font-mono text-[11px] text-[var(--tone-ink-muted)]">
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
        <span className="font-mono text-[11px] text-[var(--tone-ink-muted)]">
          {value === 100 ? "87 / 87" : `${Math.round((value / 100) * 87)} / 87`}
        </span>
        <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
          <button
            type="button"
            onClick={() => setValue((v) => Math.max(0, v - 15))}
            className="rounded-[var(--tone-radius-sm)] px-2.5 py-1 font-mono text-xs text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-surface)] hover:text-[var(--tone-ink)]"
          >
            -15%
          </button>
          <button
            type="button"
            onClick={() => setValue((v) => Math.min(100, v + 15))}
            className="rounded-[var(--tone-radius-sm)] px-2.5 py-1 font-mono text-xs text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-surface)] hover:text-[var(--tone-ink)]"
          >
            +15%
          </button>
          <button
            type="button"
            onClick={() => setValue(done ? 42 : 100)}
            className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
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
    <div className="w-full max-w-md rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[var(--tone-ink)]">
          {isZh ? "节点资源配额" : "Node Resource Quota"}
        </span>
        <span className="font-mono text-[11px] text-[var(--tone-ink-muted)]">{usage} / 100 GB</span>
      </div>
      <div className="space-y-3">
        <ToneMeter
          value={usage}
          max={100}
          tone="auto"
          label={isZh ? "持久化存储（阈值自动变色）" : "Persistent volume (auto tone)"}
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
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
          {presets.map((preset) => {
            const active = usage === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() => setUsage(preset.value)}
                className={`rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs transition-colors ${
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
    <div className="w-full max-w-md space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ToneSpinner size="sm" locale={locale} />
          <div>
            <div className="text-xs font-medium text-[var(--tone-ink)]">
              {busy
                ? isZh
                  ? "正在校验 87 项注册表产物…"
                  : "Verifying 87 registry items…"
                : isZh
                  ? "队列空闲 · 等待触发"
                  : "Queue idle · Ready"}
            </div>
            <div className="font-mono text-[11px] text-[var(--tone-ink-muted)]">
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
            <span className="font-mono text-[10px] text-[var(--tone-ink-muted)]">{sz}</span>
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
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
          <button
            type="button"
            onClick={() => setLoading(true)}
            className={`rounded-[var(--tone-radius-sm)] px-3 py-1 text-xs transition-colors ${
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
            className={`rounded-[var(--tone-radius-sm)] px-3 py-1 text-xs transition-colors ${
              !loading
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {isZh ? "已就绪内容" : "Loaded"}
          </button>
        </div>
      </div>
      <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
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
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] font-mono text-xs font-semibold text-[var(--tone-ink)]">
                  LW
                </span>
                <div>
                  <div className="text-xs font-semibold text-[var(--tone-ink)]">Lin Wei</div>
                  <div className="font-mono text-[11px] text-[var(--tone-ink-muted)]">
                    v2.0.4 · 2m ago
                  </div>
                </div>
              </div>
              <ToneBadge tone="success" dot>
                {isZh ? "已通过" : "Ready"}
              </ToneBadge>
            </div>
            <p className="text-xs leading-relaxed text-[var(--tone-ink-secondary)]">
              {isZh
                ? "已完成 Liquid Glass 表面折射参数与双极语义令牌回归校验。"
                : "Completed Liquid Glass optical calibration and bipolar token checks."}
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
        tone="info"
        title={locale === "zh" ? "新版本可用" : "Update available"}
        dismissible
        onDismiss={() => setVisible(false)}
      >
        {locale === "zh"
          ? "Tone UI 2.0 现已支持 Base UI 1.9 原语。"
          : "Tone UI 2.0 now ships Base UI 1.9 primitives."}
      </ToneBanner>
      <ToneBanner tone="warning" title={locale === "zh" ? "配额提醒" : "Quota notice"}>
        {locale === "zh" ? "本月 API 用量已达 85%。" : "Monthly API usage reached 85%."}
      </ToneBanner>
    </div>
  );
}

function ToasterDemo({ locale }: { locale: Locale }) {
  return (
    <ToneToaster position="bottom-right">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneButton
          variant="primary"
          size="sm"
          onClick={() => toneToast.success(locale === "zh" ? "配置已保存" : "Settings saved")}
        >
          {locale === "zh" ? "成功通知" : "Success"}
        </ToneButton>
        <ToneButton
          variant="outline"
          size="sm"
          onClick={() => toneToast.info(locale === "zh" ? "已开始后台构建" : "Build queued")}
        >
          {locale === "zh" ? "信息通知" : "Info"}
        </ToneButton>
        <ToneButton
          variant="destructive"
          size="sm"
          onClick={() =>
            toneToast.error(locale === "zh" ? "部署失败，请检查日志" : "Deployment failed")
          }
        >
          {locale === "zh" ? "错误通知" : "Error"}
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
            ? "调整筛选条件或清空关键词后重试。"
            : "Adjust filters or clear the search query."
      }
      action={
        <ToneButton size="sm" variant="outline" onClick={() => setResetCount((c) => c + 1)}>
          {isZh ? "重置筛选" : "Reset filters"}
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
        <div className="inline-flex flex-wrap rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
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
                className={`rounded-[var(--tone-radius-sm)] px-2.5 py-1 font-mono text-xs transition-colors ${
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

export const FEEDBACK_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "alert",
    name: "Alert",
    nameZh: "提示条",
    exportName: "ToneAlert",
    category: "feedback",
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
        <ToneAlert tone="info" title={locale === "zh" ? "提示" : "Info"}>
          {locale === "zh" ? "设置保存后立即生效。" : "Changes take effect after saving."}
        </ToneAlert>
        <ToneAlert tone="warning" title={locale === "zh" ? "注意" : "Warning"}>
          {locale === "zh" ? "此操作不可撤销。" : "This action cannot be undone."}
        </ToneAlert>
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 scale-90">
        <ToneAlert tone="info" title="Synced">
          Tokens active.
        </ToneAlert>
      </div>
    ),
  },
  {
    slug: "banner",
    name: "Banner",
    nameZh: "通栏公告",
    exportName: "ToneBanner",
    category: "feedback",
    registryItem: "banner",
    keywords: ["announcement", "notice", "strip", "bar", "公告栏", "横幅"],
    code: `import { ToneBanner } from "@/components/ui/banner";

export function Example() {
  return (
    <ToneBanner tone="info" title="Update available" dismissible>
      Tone UI 2.0 is ready.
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
      <div className="flex w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-warning)]/35 bg-[var(--tone-warning-soft)] px-2.5 py-1.5 text-[10px] text-[var(--tone-warning-ink)]">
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
    category: "feedback",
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
      <div className="flex w-44 items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[10px] shadow-[var(--tone-shadow-sm)]">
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
    category: "feedback",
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
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
        <ToneProgress value={68} tone="accent" label="Sync" showValue size="sm" />
      </div>
    ),
  },
  {
    slug: "meter",
    name: "Meter",
    nameZh: "用量仪表条",
    exportName: "ToneMeter",
    category: "feedback",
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
      <div className="w-44 space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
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
    category: "feedback",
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
    renderThumbnail: () => (
      <div className="flex w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5 shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center gap-2">
          <ToneSpinner size="sm" />
          <span className="text-[11px] font-medium text-[var(--tone-ink)]">Syncing…</span>
        </div>
        <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">87</span>
      </div>
    ),
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    nameZh: "骨架屏",
    exportName: "ToneSkeleton",
    category: "feedback",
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
      <div className="flex w-44 items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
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
    category: "feedback",
    registryItem: "empty-state",
    keywords: ["blank", "nodata", "illustration", "zero", "空态", "缺省页"],
    code: `import { ToneEmptyState } from "@/components/tone/empty-state";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneEmptyState
      illustration="search"
      title="No matching records"
      description="Try adjusting your filters."
      action={<ToneButton size="sm" variant="outline">Reset</ToneButton>}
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
      <div className="flex w-44 flex-col items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-center shadow-[var(--tone-shadow-xs)]">
        <span className="flex h-6 w-6 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
          <Inbox className="h-3.5 w-3.5" />
        </span>
        <span className="text-[10px] font-medium text-[var(--tone-ink)]">No matching records</span>
        <span className="rounded border border-[var(--tone-border)] px-2 py-0.5 text-[9px] text-[var(--tone-ink-secondary)]">
          Reset
        </span>
      </div>
    ),
  },
  {
    slug: "status-view",
    name: "Status View",
    nameZh: "状态页视图",
    exportName: "ToneStatusView",
    category: "feedback",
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
      <div className="flex w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5 shadow-[var(--tone-shadow-xs)]">
        <div className="text-left">
          <div className="font-mono text-sm font-semibold text-[var(--tone-ink)]">404</div>
          <div className="font-mono text-[9px] text-[var(--tone-ink-faint)]">req_94f2a8c</div>
        </div>
        <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-1 text-[10px] font-medium text-[var(--tone-ink)]">
          Retry
        </span>
      </div>
    ),
  },
];
