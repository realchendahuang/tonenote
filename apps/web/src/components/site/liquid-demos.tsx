import { ToneSlideToConfirm } from "@registry/systems/brands/tone/modules/glass";
import { ToneAccordion } from "@registry/systems/brands/tone/modules/ui/accordion";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneButtonGroup } from "@registry/systems/brands/tone/modules/ui/button-group";
import {
  ToneCard,
  ToneCardContent,
  ToneCardDescription,
  ToneCardFooter,
  ToneCardHeader,
  ToneCardTitle,
} from "@registry/systems/brands/tone/modules/ui/card";
import { ToneCheckbox } from "@registry/systems/brands/tone/modules/ui/checkbox";
import { ToneDialog } from "@registry/systems/brands/tone/modules/ui/dialog";
import { ToneDropdownMenu } from "@registry/systems/brands/tone/modules/ui/dropdown-menu";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import { TonePopover } from "@registry/systems/brands/tone/modules/ui/popover";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSelect } from "@registry/systems/brands/tone/modules/ui/select";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import {
  ToneStatefulButton,
  type ToneStatefulButtonStatus,
} from "@registry/systems/brands/tone/modules/ui/stateful-button";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import {
  ToneTable,
  ToneTableBody,
  ToneTableCell,
  ToneTableHead,
  ToneTableHeader,
  ToneTableRow,
} from "@registry/systems/brands/tone/modules/ui/table";
import { ToneTabPanel, ToneTabs } from "@registry/systems/brands/tone/modules/ui/tabs";
import { toneToast, ToneToaster } from "@registry/systems/brands/tone/modules/ui/toaster";
import { deriveToneOklchTheme, type Locale } from "@tonenote/core";
import {
  Archive,
  ArrowUpRight,
  ChevronDown,
  Copy,
  GitBranch,
  Globe,
  Link2,
  Moon,
  MoreHorizontal,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sun,
  Trash2,
} from "lucide-react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n";

/* ==========================================================================
 * Restrained Radial-Faded Hairline Grid (Shared by components-page.tsx)
 * ========================================================================== */

const GRID_COLS = 13;
const GRID_ROWS = 7;

function cellFade(col: number, row: number): number {
  const distance = Math.hypot(
    (col - (GRID_COLS - 1) / 2) / (GRID_COLS / 2),
    (row - (GRID_ROWS - 1) / 2) / (GRID_ROWS / 2)
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.5));
}

export function CenteredHairlineGrid({ offsetY = 0 }: { offsetY?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)] opacity-55"
      style={{ top: offsetY ? `calc(50% + ${offsetY}px)` : "50%" }}
    >
      {Array.from({ length: GRID_COLS * GRID_ROWS }, (_, i) => (
        <span
          key={i}
          className="relative size-10"
          style={{ opacity: cellFade(i % GRID_COLS, Math.floor(i / GRID_COLS)) }}
        >
          <span className="absolute inset-x-0 top-0 h-px bg-[var(--tone-optical-grid-line)]" />
          <span className="absolute inset-y-0 left-0 w-px bg-[var(--tone-optical-grid-line)]" />
        </span>
      ))}
    </div>
  );
}

/* ==========================================================================
 * 1. Button — Restrained Engineering Matrix (Variants · Sizes · States)
 * ========================================================================== */

function ButtonDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [loading, setLoading] = React.useState(false);
  const [accentDemo, setAccentDemo] = React.useState<"obsidian" | "cobalt">("cobalt");
  const timerRef = React.useRef<number>(0);

  React.useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const accentPreviewVars = React.useMemo(() => {
    if (accentDemo === "obsidian") return undefined;
    const derived = deriveToneOklchTheme({ accent: "cobalt", canvas: "sand" });
    return {
      "--tone-accent": derived.lightVars["--tone-accent"],
      "--tone-accent-hover": derived.lightVars["--tone-accent-hover"],
      "--tone-accent-active": derived.lightVars["--tone-accent-active"],
      "--tone-accent-solid": derived.lightVars["--tone-accent-solid"],
      "--tone-accent-solid-hover": derived.lightVars["--tone-accent-solid-hover"],
      "--tone-ink-on-accent": derived.lightVars["--tone-ink-on-accent"],
    } as React.CSSProperties;
  }, [accentDemo]);

  const triggerLoading = () => {
    if (loading) return;
    setLoading(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setLoading(false), 1400);
  };

  return (
    <div className="w-full max-w-xl">
      <div className="space-y-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
              {t("形态", "Variants")}
            </div>
            <ToneSegmentedControl<"cobalt" | "obsidian">
              size="sm"
              locale={locale}
              ariaLabel={t("品牌强调色预览", "Accent preview")}
              value={accentDemo}
              onChange={setAccentDemo}
              options={[
                { value: "cobalt", label: t("钴蓝 Accent", "Cobalt") },
                { value: "obsidian", label: t("黑曜默认", "Obsidian") },
              ]}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ToneButton variant="primary">{t("保存变更", "Primary")}</ToneButton>
            <span style={accentPreviewVars} className="inline-flex">
              <ToneButton variant="accent">{t("发布上线", "Accent")}</ToneButton>
            </span>
            <ToneButton variant="secondary">{t("次要操作", "Secondary")}</ToneButton>
            <ToneButton variant="ghost">{t("幽灵按钮", "Ghost")}</ToneButton>
            <ToneButton variant="destructive">{t("删除项目", "Destructive")}</ToneButton>
            <ToneButton variant="link">{t("文本链接", "Link")}</ToneButton>
          </div>
        </div>

        <div className="h-px bg-[var(--tone-border-subtle)]" />

        <div className="space-y-2.5">
          <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
            {t("尺寸", "Sizes")}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ToneButton variant="secondary" size="xs">
              {t("极小 xs", "XS")}
            </ToneButton>
            <ToneButton variant="secondary" size="sm">
              {t("小号 sm", "Small")}
            </ToneButton>
            <ToneButton variant="secondary" size="md">
              {t("默认 md", "Medium")}
            </ToneButton>
            <ToneButton variant="secondary" size="lg">
              {t("大号 lg", "Large")}
            </ToneButton>
            <ToneButton
              variant="secondary"
              size="icon-xs"
              aria-label={t("新建（icon-xs）", "Create (icon-xs)")}
            >
              <Plus className="size-3" strokeWidth={1.5} absoluteStrokeWidth />
            </ToneButton>
            <ToneButton
              variant="secondary"
              size="icon-sm"
              aria-label={t("新建（icon-sm）", "Create (icon-sm)")}
            >
              <Plus className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            </ToneButton>
            <ToneButton
              variant="secondary"
              size="icon"
              aria-label={t("新建项目（icon）", "Create project (icon)")}
            >
              <Plus className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            </ToneButton>
            <ToneButton
              variant="secondary"
              size="icon-lg"
              aria-label={t("新建（icon-lg）", "Create (icon-lg)")}
            >
              <Plus className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            </ToneButton>
          </div>
        </div>

        <div className="h-px bg-[var(--tone-border-subtle)]" />

        <div className="space-y-2.5">
          <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
            {t("状态", "States")}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ToneButton variant="secondary" loading={loading} onClick={triggerLoading}>
              {t("点击加载", "Save changes")}
            </ToneButton>
            <ToneButton variant="secondary" disabled>
              {t("禁用态", "Disabled")}
            </ToneButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 2. Stateful Button — Async State Morph
 * ========================================================================== */

function StatefulButtonDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [status, setStatus] = React.useState<ToneStatefulButtonStatus>("idle");
  const timersRef = React.useRef<number[]>([]);

  React.useEffect(
    () => () => {
      for (const id of timersRef.current) window.clearTimeout(id);
    },
    []
  );

  const run = () => {
    if (status === "loading") return;
    setStatus("loading");
    timersRef.current.push(
      window.setTimeout(() => setStatus("success"), 1100),
      window.setTimeout(() => setStatus("idle"), 2600)
    );
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <ToneStatefulButton
        variant="primary"
        status={status}
        idleLabel={t("部署生产环境", "Deploy production")}
        loadingLabel={t("正在部署…", "Deploying…")}
        successLabel={t("已部署", "Deployed")}
        locale={locale}
        onClick={run}
      />
      <ToneButton variant="ghost" size="sm" onClick={() => setStatus("idle")}>
        <RotateCcw className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
        <span>{t("重置状态", "Reset")}</span>
      </ToneButton>
    </div>
  );
}

/* ==========================================================================
 * 3. Tabs — Product-Grade Underline + Segmented Tabs with Live Panels
 * ========================================================================== */

function TabsDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [workspaceTab, setWorkspaceTab] = React.useState<"overview" | "members" | "billing">(
    "overview"
  );
  const [settingsTab, setSettingsTab] = React.useState<"general" | "security" | "tokens">(
    "general"
  );

  return (
    <div className="w-full max-w-lg space-y-6">
      {/* Horizontal Liquid Glass Tabs with Badge */}
      <div className="w-full">
        <ToneTabs
          ariaLabel={t("工作区视图", "Workspace views")}
          value={workspaceTab}
          onChange={setWorkspaceTab}
          items={[
            { value: "overview", label: t("概览", "Overview") },
            { value: "members", label: t("成员", "Members"), badge: 6 },
            { value: "billing", label: t("账单", "Billing") },
          ]}
        >
          <ToneTabPanel value="overview" className="pt-1">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
                <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("本周部署", "Deployments")}
                </div>
                <div className="tone-tabular mt-1 text-base font-semibold text-[var(--tone-ink)]">
                  42
                </div>
              </div>
              <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
                <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("平均构建", "Build time")}
                </div>
                <div className="tone-tabular mt-1 text-base font-semibold text-[var(--tone-ink)]">
                  38s
                </div>
              </div>
              <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
                <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("可用性", "Uptime")}
                </div>
                <div className="tone-tabular mt-1 text-base font-semibold text-[var(--tone-ink)]">
                  99.98%
                </div>
              </div>
            </div>
          </ToneTabPanel>

          <ToneTabPanel value="members" className="pt-1">
            <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)]">
              {[
                {
                  name: t("林知夏", "Maya Lin"),
                  role: t("所有者", "Owner"),
                  handle: t("lin@acme.dev", "maya@acme.dev"),
                },
                {
                  name: t("陈屿", "David Chen"),
                  role: t("维护者", "Maintainer"),
                  handle: t("chen@acme.dev", "david@acme.dev"),
                },
              ].map((member) => (
                <div
                  key={member.handle}
                  className="flex items-center justify-between px-3.5 py-2.5 text-[length:calc(14px*var(--tone-font-scale,1))]"
                >
                  <div>
                    <div className="font-medium text-[var(--tone-ink)]">{member.name}</div>
                    <div className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {member.handle}
                    </div>
                  </div>
                  <ToneBadge tone="neutral">{member.role}</ToneBadge>
                </div>
              ))}
            </div>
          </ToneTabPanel>

          <ToneTabPanel value="billing" className="pt-1">
            <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-4 py-3 text-[length:calc(14px*var(--tone-font-scale,1))]">
              <div>
                <div className="font-medium text-[var(--tone-ink)]">
                  {t("团队专业版", "Team Pro")}
                </div>
                <div className="mt-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("7 月 1 日续费 · 6 席位", "Renews Jul 1 · 6 seats")}
                </div>
              </div>
              <span className="tone-tabular font-mono text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                $120/mo
              </span>
            </div>
          </ToneTabPanel>
        </ToneTabs>
      </div>

      {/* Medium Size Liquid Glass Tabs */}
      <div className="w-full">
        <ToneTabs
          size="md"
          ariaLabel={t("设置分组", "Settings tabs")}
          value={settingsTab}
          onChange={setSettingsTab}
          items={[
            { value: "general", label: t("常规", "General") },
            { value: "security", label: t("安全", "Security") },
            { value: "tokens", label: t("访问令牌", "API Tokens") },
          ]}
        >
          <ToneTabPanel value="general" className="pt-1">
            <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-4 py-3 text-[length:calc(14px*var(--tone-font-scale,1))]">
              <span className="text-[var(--tone-ink-secondary)]">
                {t("默认分支部署", "Default production branch")}
              </span>
              <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                main
              </span>
            </div>
          </ToneTabPanel>
          <ToneTabPanel value="security" className="pt-1">
            <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-4 py-3 text-[length:calc(14px*var(--tone-font-scale,1))]">
              <span className="text-[var(--tone-ink-secondary)]">
                {t("SAML 单点登录", "SAML Single Sign-On")}
              </span>
              <ToneBadge tone="success">{t("已启用", "Enabled")}</ToneBadge>
            </div>
          </ToneTabPanel>
          <ToneTabPanel value="tokens" className="pt-1">
            <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-4 py-3 text-[length:calc(14px*var(--tone-font-scale,1))]">
              <span className="font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                tn_live_••••94a2
              </span>
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t("30 天前轮换", "Rotated 30d ago")}
              </span>
            </div>
          </ToneTabPanel>
        </ToneTabs>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 4. Slide to Confirm — Production Release Confirmation Card
 * ========================================================================== */

function SlideToConfirmDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [confirmed, setConfirmed] = React.useState(false);

  return (
    <ToneCard className="w-full max-w-sm p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            {t("发布至生产环境", "Promote to production")}
          </p>
          <div className="mt-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            release/v2.4.0 · 12 checks
          </div>
        </div>
        <ToneBadge tone={confirmed ? "success" : "neutral"}>
          {confirmed ? t("已发布", "Live") : t("待确认", "Ready")}
        </ToneBadge>
      </div>

      <div className="mt-5">
        <ToneSlideToConfirm
          size="md"
          fill={false}
          successLabel={t("已触发发布", "Release started")}
          onConfirm={() => setConfirmed(true)}
        >
          {t("滑动确认发布", "Slide to release")}
        </ToneSlideToConfirm>
      </div>

      {confirmed ? (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setConfirmed(false)}
            className="tone-touch-target tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 py-1 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
          >
            <RotateCcw className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            <span>{t("重新演示", "Reset")}</span>
          </button>
        </div>
      ) : null}
    </ToneCard>
  );
}

/* ==========================================================================
 * 5. Card — Restrained Product-Grade Cards on Radix Sand Canvas (Zero Rainbow)
 * ========================================================================== */

function CardDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [previewActive, setPreviewActive] = React.useState(true);

  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-3.5 sm:grid-cols-2">
      {/* Data / KPI Card */}
      <ToneCard className="flex flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
            {t("活跃工作区", "Active Workspaces")}
          </span>
          <ToneBadge tone="success">+14.2%</ToneBadge>
        </div>
        <div className="mt-4">
          <div className="tone-tabular text-3xl leading-none font-semibold tracking-[-0.03em] text-[var(--tone-ink)]">
            12,840
          </div>
          <div className="mt-3 flex items-end gap-1">
            {[28, 36, 32, 48, 44, 58, 52, 68].map((h, idx) => (
              <span
                key={idx}
                style={{ height: `${Math.round(h * 0.36)}px` }}
                className={[
                  "flex-1 rounded-[min(var(--tone-radius-sm),3px)]",
                  idx === 7 ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <span>{t("过去 30 天", "Last 30 days")}</span>
          <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
            p95 22ms
          </span>
        </div>
      </ToneCard>

      {/* Content Card */}
      <ToneCard className="flex flex-col justify-between">
        <ToneCardHeader className="flex-col items-stretch justify-start gap-2.5 p-5 pb-4">
          <div className="flex w-full items-center justify-between gap-2">
            <ToneBadge tone="neutral">v2.4</ToneBadge>
            <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              2026-06-12
            </span>
          </div>
          <div className="space-y-1.5">
            <ToneCardTitle className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold">
              {t("统一设计变量与圆角", "Unified Token System")}
            </ToneCardTitle>
            <ToneCardDescription className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed">
              {t(
                "调整暖灰色阶并检查深浅色对比度。",
                "Updated Sand neutral ramp and contrast tokens."
              )}
            </ToneCardDescription>
          </div>
        </ToneCardHeader>
        <ToneCardFooter className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] px-5 py-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            <GitBranch className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            <span>main</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            <span>{t("查看变更", "Changelog")}</span>
            <ArrowUpRight
              className="tone-rtl-flip size-3.5"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          </span>
        </ToneCardFooter>
      </ToneCard>

      {/* Action Card (Full Width) */}
      <ToneCard className="sm:col-span-2">
        <ToneCardContent className="flex flex-row items-center justify-between gap-4 p-5 max-sm:flex-col max-sm:items-start">
          <div className="flex min-w-0 items-center gap-2.5">
            <p className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("预览环境自动部署", "Preview Deployments")}
            </p>
            <ToneBadge tone={previewActive ? "success" : "neutral"}>
              {previewActive ? t("运行中", "Active") : t("已暂停", "Paused")}
            </ToneBadge>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <ToneButton
              variant="secondary"
              size="sm"
              onClick={() => setPreviewActive((prev) => !prev)}
            >
              <span className="inline-grid text-center">
                <span
                  aria-hidden={!previewActive || undefined}
                  className={
                    previewActive ? "col-start-1 row-start-1" : "invisible col-start-1 row-start-1"
                  }
                >
                  {t("暂停", "Pause")}
                </span>
                <span
                  aria-hidden={previewActive || undefined}
                  className={
                    previewActive ? "invisible col-start-1 row-start-1" : "col-start-1 row-start-1"
                  }
                >
                  {t("恢复", "Resume")}
                </span>
              </span>
            </ToneButton>
            <ToneButton variant="primary" size="sm" onClick={() => setPreviewActive(true)}>
              {t("配置规则", "Configure")}
            </ToneButton>
          </div>
        </ToneCardContent>
      </ToneCard>
    </div>
  );
}

/* ==========================================================================
 * 6. Slider — Clean Parameter Control
 * ========================================================================== */

function SliderDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [value, setValue] = React.useState(64);

  return (
    <div className="w-full max-w-sm">
      <div className="space-y-3">
        <div className="flex items-baseline justify-between text-[length:calc(14px*var(--tone-font-scale,1))]">
          <span className="font-medium text-[var(--tone-ink)]">
            {t("显示亮度", "Display brightness")}
          </span>
          <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {value}%
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Moon
            className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <div className="min-w-0 flex-1">
            <ToneSlider
              value={value}
              onValueChange={setValue}
              min={0}
              max={100}
              showValue={false}
              showDragTooltip={false}
              aria-label={t("显示亮度", "Display brightness")}
            />
          </div>
          <Sun
            className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 7. Switch — Compact Settings Row Group
 * ========================================================================== */

function SwitchDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [alerts, setAlerts] = React.useState(true);
  const [previews, setPreviews] = React.useState(true);
  const [strictMode, setStrictMode] = React.useState(false);

  return (
    <div className="w-full max-w-sm divide-y divide-[var(--tone-border-subtle)]">
      <div className="px-4 py-3.5">
        <ToneSwitch
          checked={alerts}
          onCheckedChange={setAlerts}
          label={t("部署异常通知", "Deployment alerts")}
        />
      </div>
      <div className="px-4 py-3.5">
        <ToneSwitch
          checked={previews}
          onCheckedChange={setPreviews}
          label={t("分支预览链接", "Branch preview URLs")}
        />
      </div>
      <div className="px-4 py-3.5">
        <ToneSwitch
          checked={strictMode}
          onCheckedChange={setStrictMode}
          disabled
          label={t("严格审计日志", "Strict audit trail")}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
 * 8. Checkbox — Interactive Checklist with Indeterminate Parent
 * ========================================================================== */

function CheckboxDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [readLogs, setReadLogs] = React.useState(true);
  const [manageDeploy, setManageDeploy] = React.useState(true);
  const [editSecrets, setEditSecrets] = React.useState(false);

  const allChecked = readLogs && manageDeploy && editSecrets;
  const noneChecked = !readLogs && !manageDeploy && !editSecrets;
  const parentState: boolean | "indeterminate" = allChecked
    ? true
    : noneChecked
      ? false
      : "indeterminate";

  const toggleAll = (next: boolean) => {
    setReadLogs(next);
    setManageDeploy(next);
    setEditSecrets(next);
  };

  return (
    <div className="w-full max-w-sm">
      <div className="border-b border-[var(--tone-border-subtle)] pb-3">
        <ToneCheckbox
          checked={parentState}
          onCheckedChange={toggleAll}
          size="md"
          label={t("全部环境权限", "All environment scopes")}
        />
      </div>
      <div className="mt-3 flex flex-col items-start gap-2.5 ps-5">
        <ToneCheckbox
          checked={readLogs}
          onCheckedChange={setReadLogs}
          size="md"
          label={t("读取运行日志", "Read runtime logs")}
        />
        <ToneCheckbox
          checked={manageDeploy}
          onCheckedChange={setManageDeploy}
          size="md"
          label={t("触发与回滚部署", "Trigger & rollback deployments")}
        />
        <ToneCheckbox
          checked={editSecrets}
          onCheckedChange={setEditSecrets}
          size="md"
          label={t("修改环境变量密钥", "Edit environment secrets")}
        />
        <ToneCheckbox
          checked={false}
          disabled
          size="md"
          label={t("删除工作区（仅所有者）", "Delete workspace (owner only)")}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
 * 9. Select — Crisp Form Select with Apple G² Continuous Radius
 * ========================================================================== */

function SelectDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [region, setRegion] = React.useState("hnd1");

  return (
    <div className="w-full max-w-sm">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            {t("主部署区域", "Primary region")}
          </label>
          <ToneSelect
            locale={locale}
            value={region}
            onValueChange={setRegion}
            size="md"
            placeholder={t("选择区域", "Choose region")}
            options={[
              { value: "hnd1", label: t("东京 · hnd1（18 ms）", "Tokyo · hnd1 (18 ms)") },
              { value: "sin1", label: t("新加坡 · sin1（24 ms）", "Singapore · sin1 (24 ms)") },
              { value: "fra1", label: t("法兰克福 · fra1（31 ms）", "Frankfurt · fra1 (31 ms)") },
              {
                value: "sfo1",
                label: t("旧金山 · sfo1（维护中）", "San Francisco · sfo1 (Maintenance)"),
                disabled: true,
              },
            ]}
          />
        </div>
        <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <span>{t("当前节点", "Active node")}</span>
          <span className="font-mono font-medium text-[var(--tone-ink)]">{region}</span>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 10. Button Group — Attached Action Group + Segmented View Switcher
 * ========================================================================== */

function ButtonGroupDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [view, setView] = React.useState<"list" | "board" | "timeline">("list");
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-4">
      <ToneSegmentedControl<"list" | "board" | "timeline">
        ariaLabel={t("视图切换", "View mode")}
        size="sm"
        value={view}
        onChange={setView}
        options={[
          { value: "list", label: t("列表", "List") },
          { value: "board", label: t("看板", "Board") },
          { value: "timeline", label: t("时间线", "Timeline") },
        ]}
      />

      <ToneButtonGroup attached>
        <ToneButton
          variant="ghost"
          size="sm"
          onClick={() => setLastAction(t("已复制链接", "Link copied"))}
        >
          <Copy className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          <span>{t("复制", "Copy")}</span>
        </ToneButton>
        <ToneButton
          variant="ghost"
          size="sm"
          onClick={() => setLastAction(t("已归档条目", "Item archived"))}
        >
          <Archive className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          <span>{t("归档", "Archive")}</span>
        </ToneButton>
        <ToneButton
          variant="ghost"
          size="icon-sm"
          aria-label={t("更多操作", "More actions")}
          onClick={() => setLastAction(t("打开更多选项", "Opened more options"))}
        >
          <MoreHorizontal className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
        </ToneButton>
      </ToneButtonGroup>

      {lastAction ? (
        <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {lastAction}
        </span>
      ) : null}
    </div>
  );
}

/* ==========================================================================
 * 11. Dialog — Clean Interactive Trigger + Modern Dialog Structure Preview
 * ========================================================================== */

function DialogDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const defaultWorkspaceName = t("核心产品组", "Core Platform");
  const prevDefaultRef = React.useRef(defaultWorkspaceName);
  const [open, setOpen] = React.useState(false);
  const [workspaceName, setWorkspaceName] = React.useState(defaultWorkspaceName);
  const [draft, setDraft] = React.useState(defaultWorkspaceName);
  const [savedNotice, setSavedNotice] = React.useState(false);
  const savedTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (savedTimerRef.current !== null) window.clearTimeout(savedTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    const prevDefault = prevDefaultRef.current;
    if (prevDefault !== defaultWorkspaceName) {
      setWorkspaceName((prev) => (prev === prevDefault ? defaultWorkspaceName : prev));
      setDraft((prev) => (prev === prevDefault ? defaultWorkspaceName : prev));
      prevDefaultRef.current = defaultWorkspaceName;
    }
  }, [defaultWorkspaceName]);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (trimmed) {
      setWorkspaceName(trimmed);
      setSavedNotice(true);
      if (savedTimerRef.current !== null) window.clearTimeout(savedTimerRef.current);
      savedTimerRef.current = window.setTimeout(() => {
        savedTimerRef.current = null;
        setSavedNotice(false);
      }, 1800);
    }
    setOpen(false);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === "Enter") {
      e.preventDefault();
      handleSave();
    }
  };

  return (
    <div className="w-full max-w-lg space-y-4">
      {/* Inline Modern Dialog Anatomy Preview */}
      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)]">
        <div className="px-5 pt-5 pb-3">
          <h3 className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
            {t("重命名工作区", "Rename workspace")}
          </h3>
        </div>

        <div className="px-5 py-2">
          <label className="mb-1.5 block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            {t("工作区名称", "Workspace name")}
          </label>
          <ToneInput
            locale={locale}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={t("输入工作区名称", "Enter workspace name")}
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-3 sm:px-5">
          <span className="max-w-full min-w-0 truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {savedNotice
              ? t("已保存", "Saved")
              : t("当前：{workspaceName}", "Current: {workspaceName}", { workspaceName })}
          </span>
          <div className="ms-auto flex shrink-0 items-center gap-2">
            <ToneButton variant="secondary" size="sm" onClick={() => setDraft(workspaceName)}>
              {t("取消", "Cancel")}
            </ToneButton>
            <ToneButton variant="primary" size="sm" onClick={handleSave}>
              {t("保存更改", "Save changes")}
            </ToneButton>
          </div>
        </div>
      </div>

      {/* Live Modal Trigger Bar */}
      <div className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {workspaceName}
        </span>
        <ToneButton
          variant="secondary"
          size="sm"
          onClick={() => {
            setDraft(workspaceName);
            setOpen(true);
          }}
        >
          {t("打开模态框", "Open modal")}
        </ToneButton>
      </div>

      <ToneDialog
        locale={locale}
        open={open}
        maxWidth="sm"
        onClose={() => setOpen(false)}
        title={t("重命名工作区", "Rename workspace")}
        footer={
          <div className="flex w-full items-center justify-end gap-2">
            <ToneButton variant="secondary" size="sm" onClick={() => setOpen(false)}>
              {t("取消", "Cancel")}
            </ToneButton>
            <ToneButton variant="primary" size="sm" onClick={handleSave}>
              {t("保存更改", "Save changes")}
            </ToneButton>
          </div>
        }
      >
        <div className="space-y-1.5">
          <label className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            {t("工作区名称", "Workspace name")}
          </label>
          <ToneInput
            locale={locale}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleInputKeyDown}
          />
        </div>
      </ToneDialog>
    </div>
  );
}

/* ==========================================================================
 * 12. Toaster — Restrained Semantic Toast Triggers
 * ========================================================================== */

function ToasterDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <ToneButton
        variant="primary"
        size="md"
        onClick={() =>
          toneToast({
            title: t("更改已保存", "Changes saved"),
            tone: "neutral",
          })
        }
      >
        {t("默认通知", "Default toast")}
      </ToneButton>
      <ToneButton
        variant="secondary"
        size="md"
        onClick={() =>
          toneToast({
            title: t("部署已完成", "Deployment complete"),
            description: "v2.4.0 · hnd1 (18 ms)",
            tone: "success",
          })
        }
      >
        {t("成功通知", "Success")}
      </ToneButton>
      <ToneButton
        variant="destructive"
        size="md"
        onClick={() =>
          toneToast({
            title: t("构建校验失败", "Build check failed"),
            description: "src/schema.ts:42",
            tone: "destructive",
          })
        }
      >
        {t("错误通知", "Error")}
      </ToneButton>
      <ToneToaster position="top-right" />
    </div>
  );
}

/* ==========================================================================
 * 13. Input — Complete Form Input States with Apple G² Continuous Radius
 * ========================================================================== */

function InputDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [domain, setDomain] = React.useState("docs.acme.dev");
  const [search, setSearch] = React.useState("");
  const [slug, setSlug] = React.useState("Team Space!");

  const slugInvalid = !/^[a-z0-9-]+$/.test(slug);

  return (
    <div className="w-full max-w-md">
      <div className="space-y-4">
        {/* Default + Label + Leading Icon + Clearable */}
        <div className="space-y-1.5">
          <label
            htmlFor="demo-domain"
            className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
          >
            {t("自定义域名", "Custom domain")}
          </label>
          <ToneInput
            locale={locale}
            id="demo-domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            onClear={() => setDomain("")}
            clearable
            leadingIcon={<Globe className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />}
            placeholder="app.example.com"
          />
        </div>

        {/* Search + Trailing Kbd */}
        <div className="space-y-1.5">
          <label
            htmlFor="demo-search"
            className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
          >
            {t("快速检索", "Quick search")}
          </label>
          <ToneInput
            locale={locale}
            id="demo-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leadingIcon={<Search className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />}
            trailing={
              search ? undefined : (
                <ToneKbd variant="plain" className="pointer-events-none pe-1">
                  ⌘K
                </ToneKbd>
              )
            }
            placeholder={t("搜索项目、成员或部署记录…", "Search projects or deployments…")}
          />
        </div>

        {/* Validation Error State */}
        <div className="space-y-1.5">
          <label
            htmlFor="demo-slug"
            className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
          >
            {t("工作区标识", "Workspace slug")}
          </label>
          <ToneInput
            locale={locale}
            id="demo-slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            error={
              slugInvalid
                ? t(
                    "仅支持小写字母、数字和连字符",
                    "Use lowercase letters, numbers, and hyphens only"
                  )
                : null
            }
            placeholder="tonenote-core"
          />
        </div>

        {/* Disabled State */}
        <div className="space-y-1.5">
          <label
            htmlFor="demo-org-id"
            className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]"
          >
            {t("组织 ID（只读）", "Organization ID")}
          </label>
          <ToneInput
            locale={locale}
            id="demo-org-id"
            value="org_01j9x7k2m4"
            disabled
            className="font-mono"
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 14. Accordion — Quiet Hairline Flush FAQ
 * ========================================================================== */

function AccordionDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);

  return (
    <ToneCard className="w-full max-w-md px-5 py-1">
      <ToneAccordion
        defaultValue={["billing"]}
        items={[
          {
            id: "billing",
            title: t("团队席位如何计费？", "How are team seats billed?"),
            content: t(
              "按活跃成员数和实际使用天数折算计费，随时增减成员均会自动调整下期账单。",
              "Seats are prorated daily based on active members and adjusted automatically on the next invoice."
            ),
          },
          {
            id: "sso",
            title: t(
              "是否支持 SAML SSO 与自定义域名？",
              "Do you support SAML SSO and custom domains?"
            ),
            content: t(
              "专业版与企业版均支持 SAML 2.0 单点登录、SCIM 目录同步以及无限自定义域名。",
              "Pro and Enterprise plans include SAML 2.0 SSO, SCIM provisioning, and unlimited custom domains."
            ),
          },
          {
            id: "export",
            title: t("如何导出历史审计日志？", "How can I export audit logs?"),
            content: t(
              "可在工作区设置中一键导出 CSV / JSON 记录，或配置 Webhook 实时转发至 SIEM。",
              "Export CSV or JSON archives from workspace settings, or stream events via webhooks."
            ),
          },
        ]}
      />
    </ToneCard>
  );
}

/* ==========================================================================
 * 15. Popover — Structured Filter Popover
 * ========================================================================== */

function PopoverDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [onlyProd, setOnlyProd] = React.useState(true);
  const [onlyFailed, setOnlyFailed] = React.useState(false);

  const activeCount = (onlyProd ? 1 : 0) + (onlyFailed ? 1 : 0);

  return (
    <div className="flex flex-col items-center gap-3">
      <TonePopover
        locale={locale}
        trigger={
          <ToneButton variant="secondary" size="md">
            <SlidersHorizontal className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            <span>
              {activeCount > 0
                ? t("筛选条件 · {activeCount}", "Filters · {activeCount}", { activeCount })
                : t("筛选条件", "Filters")}
            </span>
          </ToneButton>
        }
      >
        <div className="w-60 space-y-3 p-1">
          <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] pb-2">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("部署筛选", "Filter deployments")}
            </span>
            <button
              type="button"
              onClick={() => {
                setOnlyProd(false);
                setOnlyFailed(false);
              }}
              className="tone-touch-target tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            >
              {t("重置", "Reset")}
            </button>
          </div>
          <div className="flex flex-col items-start gap-2.5">
            <ToneCheckbox
              size="sm"
              checked={onlyProd}
              onCheckedChange={setOnlyProd}
              label={t("仅看生产环境", "Production only")}
            />
            <ToneCheckbox
              size="sm"
              checked={onlyFailed}
              onCheckedChange={setOnlyFailed}
              label={t("仅看失败构建", "Failed builds only")}
            />
          </div>
        </div>
      </TonePopover>
    </div>
  );
}

/* ==========================================================================
 * 16. Dropdown Menu — Clean Action Menu with Shortcuts & Destructive Group
 * ========================================================================== */

function DropdownMenuDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [last, setLast] = React.useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-3">
      <ToneDropdownMenu
        locale={locale}
        trigger={
          <ToneButton variant="secondary" size="md">
            <span>{t("项目操作", "Project actions")}</span>
            <ChevronDown
              className="size-3.5 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          </ToneButton>
        }
        items={[
          {
            id: "dup",
            label: t("创建副本", "Duplicate"),
            icon: <Copy className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
            shortcut: "⌘D",
            onSelect: () => setLast(t("已创建副本", "Duplicated")),
          },
          {
            id: "share",
            label: t("复制链接", "Copy link"),
            icon: <Link2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
            shortcut: "⌘L",
            onSelect: () => setLast(t("已复制分享链接", "Link copied")),
          },
          { type: "separator" },
          {
            id: "archive",
            label: t("归档项目", "Archive project"),
            icon: <Archive className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
            onSelect: () => setLast(t("已归档项目", "Archived")),
          },
          {
            id: "delete",
            label: t("删除项目", "Delete project"),
            icon: <Trash2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
            destructive: true,
            onSelect: () => setLast(t("已弹出删除确认", "Delete requested")),
          },
        ]}
      />
      {last ? (
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {last}
        </span>
      ) : null}
    </div>
  );
}

/* ==========================================================================
 * 17. Badge — Restrained 90/9/1 Neutral & Semantic Status Indicators
 * ========================================================================== */

function BadgeDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);

  return (
    <ToneCard className="w-full max-w-md space-y-4 p-5">
      <div className="space-y-2.5">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
          {t("语义色阶", "Semantic Tones")}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ToneBadge tone="neutral">{t("草稿", "Neutral")}</ToneBadge>
          <ToneBadge tone="accent">{t("精选", "Accent")}</ToneBadge>
          <ToneBadge tone="info">{t("信息", "Info")}</ToneBadge>
          <ToneBadge tone="ai">AI</ToneBadge>
        </div>
      </div>

      <div className="h-px bg-[var(--tone-border-subtle)]" />

      <div className="space-y-2.5">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
          {t("状态语义", "Status")}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ToneBadge tone="success">{t("运行正常", "Operational")}</ToneBadge>
          <ToneBadge tone="warning">{t("构建排队", "Queued")}</ToneBadge>
          <ToneBadge tone="destructive">{t("校验失败", "Failed")}</ToneBadge>
          <ToneBadge tone="neutral">{t("已归档", "Archived")}</ToneBadge>
        </div>
      </div>
    </ToneCard>
  );
}

/* ==========================================================================
 * 18. Table — Clean Tabular Deployment Table with Status Dots
 * ========================================================================== */

function TableDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);

  const rows = [
    {
      endpoint: "/v1/deployments",
      region: "hnd1",
      status: "success" as const,
      statusLabel: t("正常", "Healthy"),
      p95: "18 ms",
    },
    {
      endpoint: "/v1/tokens/verify",
      region: "sin1",
      status: "success" as const,
      statusLabel: t("正常", "Healthy"),
      p95: "24 ms",
    },
    {
      endpoint: "/v1/webhooks/dispatch",
      region: "fra1",
      status: "warning" as const,
      statusLabel: t("延迟偏高", "Degraded"),
      p95: "84 ms",
    },
    {
      endpoint: "/v1/exports/audit",
      region: "iad1",
      status: "neutral" as const,
      statusLabel: t("空闲", "Idle"),
      p95: "31 ms",
    },
  ];

  return (
    <div className="w-full max-w-xl">
      <ToneTable>
        <ToneTableHeader>
          <ToneTableRow>
            <ToneTableHead>{t("接口路径", "Endpoint")}</ToneTableHead>
            <ToneTableHead>{t("区域", "Region")}</ToneTableHead>
            <ToneTableHead>{t("状态", "Status")}</ToneTableHead>
            <ToneTableHead className="text-end">P95</ToneTableHead>
          </ToneTableRow>
        </ToneTableHeader>
        <ToneTableBody>
          {rows.map((row) => (
            <ToneTableRow key={row.endpoint}>
              <ToneTableCell className="font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                {row.endpoint}
              </ToneTableCell>
              <ToneTableCell className="font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {row.region}
              </ToneTableCell>
              <ToneTableCell>
                <ToneBadge tone={row.status}>{row.statusLabel}</ToneBadge>
              </ToneTableCell>
              <ToneTableCell className="tone-tabular text-end font-sans text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                {row.p95}
              </ToneTableCell>
            </ToneTableRow>
          ))}
        </ToneTableBody>
      </ToneTable>
    </div>
  );
}

/* ==========================================================================
 * Registry Map for Flagship Component Detail Demos
 * ========================================================================== */

export interface FlagshipDemoRecord {
  Component: React.ComponentType<{ locale: Locale }>;
  /** Whether the tile stage supports the global Quick TempoSwitch. */
  tempo?: boolean;
  /** Copy-ready TSX usage shown in the Code tab on the component detail page. */
  source: string;
}

export const FLAGSHIP_LIQUID_DEMOS: Record<string, FlagshipDemoRecord> = {
  button: {
    Component: ButtonDemo,
    source: `import { ToneButton } from "@/components/ui/button";
import { useState } from "react";

export function ButtonMatrixDemo() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <ToneButton variant="primary">Primary</ToneButton>
        <ToneButton variant="accent">Publish</ToneButton>
        <ToneButton variant="secondary">Secondary</ToneButton>
        <ToneButton variant="ghost">Ghost</ToneButton>
        <ToneButton variant="destructive">Destructive</ToneButton>
        <ToneButton variant="link">Link</ToneButton>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ToneButton variant="secondary" size="sm">Small</ToneButton>
        <ToneButton variant="secondary" size="md">Medium</ToneButton>
        <ToneButton variant="secondary" size="lg">Large</ToneButton>
        <ToneButton
          variant="secondary"
          loading={loading}
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 1400);
          }}
        >
          Save changes
        </ToneButton>
        <ToneButton variant="secondary" disabled>Disabled</ToneButton>
      </div>
    </div>
  );
}`,
  },
  "stateful-button": {
    Component: StatefulButtonDemo,
    source: `import { ToneStatefulButton, type ToneStatefulButtonStatus } from "@/components/ui/stateful-button";
import { useState } from "react";

export function DeployActionDemo() {
  const [status, setStatus] = useState<ToneStatefulButtonStatus>("idle");
  const deploy = () => {
    setStatus("loading");
    setTimeout(() => setStatus("success"), 1100);
  };
  return (
    <ToneStatefulButton
      variant="primary"
      status={status}
      idleLabel="Deploy production"
      loadingLabel="Deploying…"
      successLabel="Deployed"
      onClick={deploy}
    />
  );
}`,
  },
  tabs: {
    Component: TabsDemo,
    source: `import { ToneTabs, ToneTabPanel } from "@/components/ui/tabs";
import { useState } from "react";

export function WorkspaceTabsDemo() {
  const [tab, setTab] = useState<"overview" | "members" | "billing">("overview");

  return (
    <ToneTabs
      value={tab}
      onChange={setTab}
      items={[
        { value: "overview", label: "Overview" },
        { value: "members", label: "Members", badge: 6 },
        { value: "billing", label: "Billing" },
      ]}
    >
      <ToneTabPanel value="overview">Deployments: 42 · Uptime: 99.98%</ToneTabPanel>
      <ToneTabPanel value="members">6 active workspace members</ToneTabPanel>
      <ToneTabPanel value="billing">Team Pro · $120/mo</ToneTabPanel>
    </ToneTabs>
  );
}`,
  },
  "slide-to-confirm": {
    Component: SlideToConfirmDemo,
    source: `import { ToneSlideToConfirm } from "@/components/tone/glass";

export function ReleaseConfirmDemo() {
  return (
    <ToneSlideToConfirm
      size="md"
      fill={false}
      successLabel="Release started"
      onConfirm={() => {}}
    >
      Slide to release
    </ToneSlideToConfirm>
  );
}`,
  },
  card: {
    Component: CardDemo,
    source: `import {
  ToneCard,
  ToneCardHeader,
  ToneCardTitle,
  ToneCardDescription,
  ToneCardFooter,
} from "@/components/ui/card";
import { ToneBadge } from "@/components/ui/badge";
import { ToneButton } from "@/components/ui/button";

export function ProductCardDemo() {
  return (
    <ToneCard className="max-w-sm">
      <ToneCardHeader className="flex-col items-stretch justify-start gap-2 p-5 pb-3">
        <ToneBadge tone="neutral" className="w-fit">v2.4</ToneBadge>
        <ToneCardTitle>Unified Token System</ToneCardTitle>
        <ToneCardDescription>
          Updated Sand neutral ramp and contrast tokens.
        </ToneCardDescription>
      </ToneCardHeader>
      <ToneCardFooter className="flex justify-end gap-2 border-t border-[var(--tone-border-subtle)] px-5 py-3">
        <ToneButton variant="secondary" size="sm">Cancel</ToneButton>
        <ToneButton variant="primary" size="sm">Configure</ToneButton>
      </ToneCardFooter>
    </ToneCard>
  );
}`,
  },
  slider: {
    Component: SliderDemo,
    source: `import { ToneSlider } from "@/components/ui/slider";
import { useState } from "react";

export function BrightnessSliderDemo() {
  const [value, setValue] = useState(64);
  return (
    <ToneSlider
      value={value}
      onValueChange={setValue}
      min={0}
      max={100}
      showValue={false}
      aria-label="Display brightness"
    />
  );
}`,
  },
  switch: {
    Component: SwitchDemo,
    source: `import { ToneSwitch } from "@/components/ui/switch";
import { useState } from "react";

export function SettingsSwitchDemo() {
  const [alerts, setAlerts] = useState(true);
  return (
    <ToneSwitch
      checked={alerts}
      onCheckedChange={setAlerts}
      label="Deployment alerts"
    />
  );
}`,
  },
  checkbox: {
    Component: CheckboxDemo,
    source: `import { ToneCheckbox } from "@/components/ui/checkbox";
import { useState } from "react";

export function ScopeCheckboxDemo() {
  const [checked, setChecked] = useState(true);
  return (
    <ToneCheckbox
      checked={checked}
      onCheckedChange={setChecked}
      label="Read runtime logs"
    />
  );
}`,
  },
  select: {
    Component: SelectDemo,
    source: `import { ToneSelect } from "@/components/ui/select";
import { useState } from "react";

export function RegionSelectDemo() {
  const [region, setRegion] = useState("hnd1");
  return (
    <ToneSelect
      value={region}
      onValueChange={setRegion}
      size="md"
      options={[
        { value: "hnd1", label: "Tokyo · hnd1 (18 ms)" },
        { value: "sin1", label: "Singapore · sin1 (24 ms)" },
        { value: "fra1", label: "Frankfurt · fra1 (31 ms)" },
      ]}
    />
  );
}`,
  },
  "button-group": {
    Component: ButtonGroupDemo,
    source: `import { ToneButton } from "@/components/ui/button";
import { ToneButtonGroup } from "@/components/ui/button-group";
import { ToneSegmentedControl } from "@/components/ui/segmented-control";
import { useState } from "react";

export function ViewToolbarDemo() {
  const [view, setView] = useState<"list" | "board" | "timeline">("list");

  return (
    <div className="flex flex-col items-center gap-4">
      <ToneSegmentedControl
        value={view}
        onChange={setView}
        options={[
          { value: "list", label: "List" },
          { value: "board", label: "Board" },
          { value: "timeline", label: "Timeline" },
        ]}
      />
      <ToneButtonGroup attached>
        <ToneButton variant="ghost" size="sm">Copy</ToneButton>
        <ToneButton variant="ghost" size="sm">Archive</ToneButton>
      </ToneButtonGroup>
    </div>
  );
}`,
  },
  dialog: {
    Component: DialogDemo,
    source: `import { ToneButton } from "@/components/ui/button";
import { ToneDialog } from "@/components/ui/dialog";
import { ToneInput } from "@/components/ui/input";
import { useState } from "react";

export function RenameWorkspaceDialogDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ToneButton variant="secondary" onClick={() => setOpen(true)}>
        Open modal
      </ToneButton>
      <ToneDialog
        open={open}
        maxWidth="sm"
        onClose={() => setOpen(false)}
        title="Rename workspace"
        footer={
          <div className="flex w-full justify-end gap-2">
            <ToneButton variant="secondary" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </ToneButton>
            <ToneButton variant="primary" size="sm" onClick={() => setOpen(false)}>
              Save changes
            </ToneButton>
          </div>
        }
      >
        <ToneInput defaultValue="Core Platform" />
      </ToneDialog>
    </>
  );
}`,
  },
  toaster: {
    Component: ToasterDemo,
    source: `import { ToneButton } from "@/components/ui/button";
import { ToneToaster, toneToast } from "@/components/ui/toaster";

export function ToastDemo() {
  return (
    <>
      <ToneButton
        variant="primary"
        onClick={() =>
          toneToast({
            title: "Deployment complete",
            description: "v2.4.0 · hnd1 (18 ms)",
            tone: "success",
          })
        }
      >
        Trigger toast
      </ToneButton>
      <ToneToaster position="top-right" />
    </>
  );
}`,
  },
  input: {
    Component: InputDemo,
    source: `import { ToneInput } from "@/components/ui/input";
import { Globe, Search } from "lucide-react";

export function FormInputDemo() {
  return (
    <div className="w-full max-w-sm space-y-4">
      <ToneInput
        leadingIcon={<Globe className="size-3.5" />}
        defaultValue="docs.tonenote.app"
        clearable
      />
      <ToneInput
        leadingIcon={<Search className="size-3.5" />}
        placeholder="Search projects…"
      />
      <ToneInput
        defaultValue="Team Space!"
        error="Use lowercase letters, numbers, and hyphens only"
      />
      <ToneInput
        value="org_01j9x7k2m4"
        disabled
        className="font-mono"
      />
    </div>
  );
}`,
  },
  accordion: {
    Component: AccordionDemo,
    source: `import { ToneAccordion } from "@/components/ui/accordion";
import { ToneCard } from "@/components/ui/card";

export function FaqAccordionDemo() {
  return (
    <ToneCard className="px-5 py-1">
      <ToneAccordion
        defaultValue={["billing"]}
        items={[
          {
            id: "billing",
            title: "How are team seats billed?",
            content: "Seats are prorated daily based on active members.",
          },
          {
            id: "sso",
            title: "Do you support SAML SSO?",
            content: "Pro and Enterprise plans include SAML 2.0 SSO and SCIM.",
          },
        ]}
      />
    </ToneCard>
  );
}`,
  },
  popover: {
    Component: PopoverDemo,
    source: `import { ToneButton } from "@/components/ui/button";
import { ToneCheckbox } from "@/components/ui/checkbox";
import { TonePopover } from "@/components/ui/popover";

export function FilterPopoverDemo() {
  return (
    <TonePopover trigger={<ToneButton variant="secondary">Filters</ToneButton>}>
      <div className="flex w-56 flex-col items-start gap-2.5 p-1">
        <ToneCheckbox size="sm" defaultChecked label="Production only" />
        <ToneCheckbox size="sm" label="Failed builds only" />
      </div>
    </TonePopover>
  );
}`,
  },
  "dropdown-menu": {
    Component: DropdownMenuDemo,
    source: `import { ToneButton } from "@/components/ui/button";
import { ToneDropdownMenu } from "@/components/ui/dropdown-menu";

export function ProjectActionsDemo() {
  return (
    <ToneDropdownMenu
      trigger={<ToneButton variant="secondary">Project actions</ToneButton>}
      items={[
        { id: "dup", label: "Duplicate", shortcut: "⌘D" },
        { id: "share", label: "Copy link", shortcut: "⌘L" },
        { type: "separator" },
        { id: "archive", label: "Archive project" },
        { id: "delete", label: "Delete project", destructive: true },
      ]}
    />
  );
}`,
  },
  badge: {
    Component: BadgeDemo,
    source: `import { ToneBadge } from "@/components/ui/badge";

export function StatusBadgesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <ToneBadge tone="neutral">v2.4.0</ToneBadge>
      <ToneBadge tone="success">Operational</ToneBadge>
      <ToneBadge tone="warning">Queued</ToneBadge>
      <ToneBadge tone="destructive">Failed</ToneBadge>
    </div>
  );
}`,
  },
  table: {
    Component: TableDemo,
    source: `import { ToneBadge } from "@/components/ui/badge";
import {
  ToneTable,
  ToneTableBody,
  ToneTableCell,
  ToneTableHead,
  ToneTableHeader,
  ToneTableRow,
} from "@/components/ui/table";

export function EndpointsTableDemo() {
  return (
    <ToneTable>
      <ToneTableHeader>
        <ToneTableRow>
          <ToneTableHead>Endpoint</ToneTableHead>
          <ToneTableHead>Status</ToneTableHead>
          <ToneTableHead className="text-end">P95</ToneTableHead>
        </ToneTableRow>
      </ToneTableHeader>
      <ToneTableBody>
        <ToneTableRow>
          <ToneTableCell className="font-mono">/v1/deployments</ToneTableCell>
          <ToneTableCell>
            <ToneBadge tone="success">Healthy</ToneBadge>
          </ToneTableCell>
          <ToneTableCell className="tone-tabular text-end font-sans">18 ms</ToneTableCell>
        </ToneTableRow>
      </ToneTableBody>
    </ToneTable>
  );
}`,
  },
};
