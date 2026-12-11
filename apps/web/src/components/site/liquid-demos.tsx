import { ToneActionButton, ToneSlideToConfirm } from "@registry/systems/brands/tone/modules/glass";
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
import { ToneSelect } from "@registry/systems/brands/tone/modules/ui/select";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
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
import type { Locale } from "@tonenote/core";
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
  const isZh = locale === "zh";
  const [loading, setLoading] = React.useState(false);
  const timerRef = React.useRef<number>(0);

  React.useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const triggerLoading = () => {
    if (loading) return;
    setLoading(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setLoading(false), 1400);
  };

  return (
    <div className="w-full max-w-xl rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 sm:p-6">
      <div className="space-y-5">
        <div className="space-y-2.5">
          <div className="text-[13px] font-medium text-[var(--tone-ink-muted)]">
            {isZh ? "形态" : "Variants"}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ToneButton variant="primary">{isZh ? "保存变更" : "Primary"}</ToneButton>
            <ToneButton variant="secondary">{isZh ? "次要操作" : "Secondary"}</ToneButton>
            <ToneButton variant="outline">{isZh ? "线框按钮" : "Outline"}</ToneButton>
            <ToneButton variant="ghost">{isZh ? "幽灵按钮" : "Ghost"}</ToneButton>
            <ToneButton variant="destructive">{isZh ? "删除项目" : "Destructive"}</ToneButton>
          </div>
        </div>

        <div className="h-px bg-[var(--tone-border-subtle)]" />

        <div className="space-y-2.5">
          <div className="text-[13px] font-medium text-[var(--tone-ink-muted)]">
            {isZh ? "尺寸" : "Sizes"}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ToneButton variant="secondary" size="sm">
              {isZh ? "小号 sm" : "Small"}
            </ToneButton>
            <ToneButton variant="secondary" size="md">
              {isZh ? "默认 md" : "Medium"}
            </ToneButton>
            <ToneButton variant="secondary" size="lg">
              {isZh ? "大号 lg" : "Large"}
            </ToneButton>
            <ToneButton
              variant="outline"
              size="icon"
              aria-label={isZh ? "新建项目" : "Create project"}
            >
              <Plus className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            </ToneButton>
          </div>
        </div>

        <div className="h-px bg-[var(--tone-border-subtle)]" />

        <div className="space-y-2.5">
          <div className="text-[13px] font-medium text-[var(--tone-ink-muted)]">
            {isZh ? "状态" : "States"}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ToneButton
              variant="primary"
              loading={loading}
              onClick={triggerLoading}
              className="min-w-[108px]"
            >
              {loading ? (isZh ? "提交中" : "Saving") : isZh ? "点击加载" : "Save changes"}
            </ToneButton>
            <ToneButton variant="secondary" disabled>
              {isZh ? "禁用态" : "Disabled"}
            </ToneButton>
            <ToneButton variant="accent">{isZh ? "发布上线" : "Publish"}</ToneButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 2. Action Button — Async State Morph (No Hardcoded Bright Blue)
 * ========================================================================== */

function ActionButtonDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [state, setState] = React.useState<"idle" | "pending" | "success">("idle");
  const timersRef = React.useRef<number[]>([]);

  React.useEffect(
    () => () => {
      for (const id of timersRef.current) window.clearTimeout(id);
    },
    []
  );

  const run = () => {
    if (state === "pending") return;
    setState("pending");
    timersRef.current.push(
      window.setTimeout(() => setState("success"), 1100),
      window.setTimeout(() => setState("idle"), 2600)
    );
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <ToneActionButton
        variant="primary"
        state={state}
        className="h-9 min-w-[144px] rounded-[var(--tone-radius-md)] px-4 text-[14px] font-medium"
        pendingLabel={isZh ? "正在部署…" : "Deploying…"}
        successLabel={isZh ? "已部署" : "Deployed"}
        onClick={run}
      >
        {isZh ? "部署生产环境" : "Deploy production"}
      </ToneActionButton>
      <button
        type="button"
        onClick={() => setState("idle")}
        className="tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 py-1 text-[13px] font-medium text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
      >
        <RotateCcw className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
        <span>{isZh ? "重置状态" : "Reset"}</span>
      </button>
    </div>
  );
}

/* ==========================================================================
 * 3. Tabs — Product-Grade Underline + Segmented Tabs with Live Panels
 * ========================================================================== */

function TabsDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [workspaceTab, setWorkspaceTab] = React.useState<"overview" | "members" | "billing">(
    "overview"
  );
  const [settingsTab, setSettingsTab] = React.useState<"general" | "security" | "tokens">(
    "general"
  );

  return (
    <div className="w-full max-w-lg space-y-6">
      {/* Underline Tabs */}
      <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 sm:p-5">
        <ToneTabs
          variant="underline"
          ariaLabel={isZh ? "工作区视图" : "Workspace views"}
          value={workspaceTab}
          onChange={setWorkspaceTab}
          items={[
            { value: "overview", label: isZh ? "概览" : "Overview" },
            { value: "members", label: isZh ? "成员" : "Members", badge: 6 },
            { value: "billing", label: isZh ? "账单" : "Billing" },
          ]}
        >
          <ToneTabPanel value="overview" className="pt-3">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2.5">
                <div className="text-[13px] text-[var(--tone-ink-muted)]">
                  {isZh ? "本周部署" : "Deployments"}
                </div>
                <div className="tone-tabular mt-1 text-base font-semibold text-[var(--tone-ink)]">
                  42
                </div>
              </div>
              <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2.5">
                <div className="text-[13px] text-[var(--tone-ink-muted)]">
                  {isZh ? "平均构建" : "Build time"}
                </div>
                <div className="tone-tabular mt-1 text-base font-semibold text-[var(--tone-ink)]">
                  38s
                </div>
              </div>
              <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2.5">
                <div className="text-[13px] text-[var(--tone-ink-muted)]">
                  {isZh ? "可用性" : "Uptime"}
                </div>
                <div className="tone-tabular mt-1 text-base font-semibold text-[var(--tone-ink)]">
                  99.98%
                </div>
              </div>
            </div>
          </ToneTabPanel>

          <ToneTabPanel value="members" className="pt-3">
            <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]">
              {(isZh
                ? [
                    { name: "林知夏", role: "所有者", handle: "lin@acme.dev" },
                    { name: "陈屿", role: "维护者", handle: "chen@acme.dev" },
                  ]
                : [
                    { name: "Maya Lin", role: "Owner", handle: "maya@acme.dev" },
                    { name: "David Chen", role: "Maintainer", handle: "david@acme.dev" },
                  ]
              ).map((member) => (
                <div
                  key={member.handle}
                  className="flex items-center justify-between px-3.5 py-2.5 text-[14px]"
                >
                  <div>
                    <div className="font-medium text-[var(--tone-ink)]">{member.name}</div>
                    <div className="font-mono text-[13px] text-[var(--tone-ink-muted)]">
                      {member.handle}
                    </div>
                  </div>
                  <ToneBadge variant="outline" tone="neutral">
                    {member.role}
                  </ToneBadge>
                </div>
              ))}
            </div>
          </ToneTabPanel>

          <ToneTabPanel value="billing" className="pt-3">
            <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-3 text-[14px]">
              <div>
                <div className="font-medium text-[var(--tone-ink)]">
                  {isZh ? "团队专业版" : "Team Pro"}
                </div>
                <div className="mt-0.5 text-[13px] text-[var(--tone-ink-muted)]">
                  {isZh ? "7 月 1 日续费 · 6 席位" : "Renews Jul 1 · 6 seats"}
                </div>
              </div>
              <span className="tone-tabular font-mono text-[15px] font-semibold text-[var(--tone-ink)]">
                $120/mo
              </span>
            </div>
          </ToneTabPanel>
        </ToneTabs>
      </div>

      {/* Segmented Capsule Tabs */}
      <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 sm:p-5">
        <ToneTabs
          variant="segmented"
          ariaLabel={isZh ? "设置分组" : "Settings tabs"}
          value={settingsTab}
          onChange={setSettingsTab}
          items={[
            { value: "general", label: isZh ? "常规" : "General" },
            { value: "security", label: isZh ? "安全" : "Security" },
            { value: "tokens", label: isZh ? "访问令牌" : "API Tokens" },
          ]}
        >
          <ToneTabPanel value="general" className="pt-2">
            <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-3 text-[14px]">
              <span className="text-[var(--tone-ink-secondary)]">
                {isZh ? "默认分支部署" : "Default production branch"}
              </span>
              <span className="font-mono text-[13px] font-medium text-[var(--tone-ink)]">main</span>
            </div>
          </ToneTabPanel>
          <ToneTabPanel value="security" className="pt-2">
            <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-3 text-[14px]">
              <span className="text-[var(--tone-ink-secondary)]">
                {isZh ? "SAML 单点登录" : "SAML Single Sign-On"}
              </span>
              <ToneBadge variant="plain" tone="success" dot>
                {isZh ? "已启用" : "Enabled"}
              </ToneBadge>
            </div>
          </ToneTabPanel>
          <ToneTabPanel value="tokens" className="pt-2">
            <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-3 text-[14px]">
              <span className="font-mono text-[13.5px] text-[var(--tone-ink)]">
                tn_live_••••94a2
              </span>
              <span className="text-[13px] text-[var(--tone-ink-muted)]">
                {isZh ? "30 天前轮换" : "Rotated 30d ago"}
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
  const isZh = locale === "zh";
  const [confirmed, setConfirmed] = React.useState(false);

  return (
    <ToneCard radius="xl" className="w-full max-w-sm p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "发布至生产环境" : "Promote to production"}
          </p>
          <p className="mt-1 font-mono text-[13px] text-[var(--tone-ink-muted)]">
            release/v2.4.0 · 12 checks
          </p>
        </div>
        <ToneBadge variant="plain" tone={confirmed ? "success" : "neutral"} dot>
          {confirmed ? (isZh ? "已发布" : "Live") : isZh ? "待确认" : "Ready"}
        </ToneBadge>
      </div>

      <div className="mt-5">
        <ToneSlideToConfirm
          size="md"
          fill={false}
          successLabel={isZh ? "已触发发布" : "Release started"}
          onConfirm={() => setConfirmed(true)}
        >
          {isZh ? "滑动确认发布" : "Slide to release"}
        </ToneSlideToConfirm>
      </div>

      {confirmed ? (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setConfirmed(false)}
            className="tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 py-1 text-[13px] font-medium text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
          >
            <RotateCcw className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            <span>{isZh ? "重新演示" : "Reset"}</span>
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
  const isZh = locale === "zh";
  const [previewActive, setPreviewActive] = React.useState(true);

  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-3.5 sm:grid-cols-2">
      {/* Data / KPI Card */}
      <ToneCard radius="xl" className="flex flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[14px] font-medium text-[var(--tone-ink-muted)]">
            {isZh ? "活跃工作区" : "Active Workspaces"}
          </span>
          <ToneBadge variant="plain" tone="success" dot>
            +14.2%
          </ToneBadge>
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
                  "flex-1 rounded-[2px]",
                  idx === 7 ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3 text-[13px] text-[var(--tone-ink-muted)]">
          <span>{isZh ? "过去 30 天" : "Last 30 days"}</span>
          <span className="tone-tabular font-mono">p95 22ms</span>
        </div>
      </ToneCard>

      {/* Content Card */}
      <ToneCard radius="xl" className="flex flex-col justify-between">
        <ToneCardHeader className="flex-col items-stretch justify-start gap-2.5 p-5 pb-4">
          <div className="flex w-full items-center justify-between gap-2">
            <ToneBadge variant="outline" tone="neutral">
              v2.4
            </ToneBadge>
            <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">2026-06-12</span>
          </div>
          <div className="space-y-1.5">
            <ToneCardTitle className="text-[15px] font-semibold">
              {isZh ? "统一令牌与圆角体系" : "Unified Token System"}
            </ToneCardTitle>
            <ToneCardDescription className="text-[14px] leading-relaxed">
              {isZh
                ? "更新暖灰阶梯与亮暗模式对比度校验。"
                : "Updated Sand neutral ramp and contrast tokens."}
            </ToneCardDescription>
          </div>
        </ToneCardHeader>
        <ToneCardFooter className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] px-5 py-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[13px] text-[var(--tone-ink-muted)]">
            <GitBranch className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            <span>main</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--tone-ink)]">
            <span>{isZh ? "查看变更" : "Changelog"}</span>
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </span>
        </ToneCardFooter>
      </ToneCard>

      {/* Action Card (Full Width) */}
      <ToneCard radius="xl" className="sm:col-span-2">
        <ToneCardContent className="flex flex-row items-center justify-between gap-4 p-5 max-sm:flex-col max-sm:items-start">
          <div className="flex min-w-0 items-center gap-2.5">
            <p className="text-[15px] font-semibold text-[var(--tone-ink)]">
              {isZh ? "预览环境自动部署" : "Preview Deployments"}
            </p>
            <ToneBadge variant="plain" tone={previewActive ? "success" : "neutral"} dot>
              {previewActive ? (isZh ? "运行中" : "Active") : isZh ? "已暂停" : "Paused"}
            </ToneBadge>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <ToneButton
              variant="outline"
              size="sm"
              onClick={() => setPreviewActive((prev) => !prev)}
            >
              {previewActive ? (isZh ? "暂停" : "Pause") : isZh ? "恢复" : "Resume"}
            </ToneButton>
            <ToneButton variant="primary" size="sm" onClick={() => setPreviewActive(true)}>
              {isZh ? "配置规则" : "Configure"}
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
  const isZh = locale === "zh";
  const [value, setValue] = React.useState(64);

  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
      <div className="space-y-3">
        <div className="flex items-baseline justify-between text-[14px]">
          <span className="font-medium text-[var(--tone-ink)]">
            {isZh ? "显示亮度" : "Display brightness"}
          </span>
          <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-muted)]">
            {value}%
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Moon
            className="size-4 shrink-0 text-[var(--tone-ink-faint)]"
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
              aria-label={isZh ? "显示亮度" : "Display brightness"}
            />
          </div>
          <Sun
            className="size-4 shrink-0 text-[var(--tone-ink-faint)]"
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
  const isZh = locale === "zh";
  const [alerts, setAlerts] = React.useState(true);
  const [previews, setPreviews] = React.useState(true);
  const [strictMode, setStrictMode] = React.useState(false);

  return (
    <div className="w-full max-w-sm divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
      <div className="px-4 py-3.5">
        <ToneSwitch
          checked={alerts}
          onCheckedChange={setAlerts}
          label={isZh ? "部署异常通知" : "Deployment alerts"}
        />
      </div>
      <div className="px-4 py-3.5">
        <ToneSwitch
          checked={previews}
          onCheckedChange={setPreviews}
          label={isZh ? "分支预览链接" : "Branch preview URLs"}
        />
      </div>
      <div className="px-4 py-3.5">
        <ToneSwitch
          checked={strictMode}
          onCheckedChange={setStrictMode}
          disabled
          label={isZh ? "严格审计日志" : "Strict audit trail"}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
 * 8. Checkbox — Interactive Checklist with Indeterminate Parent
 * ========================================================================== */

function CheckboxDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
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
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="border-b border-[var(--tone-border-subtle)] pb-3">
        <ToneCheckbox
          checked={parentState}
          onCheckedChange={toggleAll}
          size="md"
          label={isZh ? "全部环境权限" : "All environment scopes"}
        />
      </div>
      <div className="mt-3 flex flex-col items-start gap-2.5 pl-5">
        <ToneCheckbox
          checked={readLogs}
          onCheckedChange={setReadLogs}
          size="md"
          label={isZh ? "读取运行日志" : "Read runtime logs"}
        />
        <ToneCheckbox
          checked={manageDeploy}
          onCheckedChange={setManageDeploy}
          size="md"
          label={isZh ? "触发与回滚部署" : "Trigger & rollback deployments"}
        />
        <ToneCheckbox
          checked={editSecrets}
          onCheckedChange={setEditSecrets}
          size="md"
          label={isZh ? "修改环境变量密钥" : "Edit environment secrets"}
        />
        <ToneCheckbox
          checked={false}
          disabled
          size="md"
          label={isZh ? "删除工作区（仅所有者）" : "Delete workspace (owner only)"}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
 * 9. Select — Crisp Form Select with Apple G² Continuous Radius
 * ========================================================================== */

function SelectDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [region, setRegion] = React.useState("hnd1");

  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="block text-[14px] font-medium text-[var(--tone-ink)]">
            {isZh ? "主部署区域" : "Primary region"}
          </label>
          <ToneSelect
            locale={locale}
            value={region}
            onValueChange={setRegion}
            size="md"
            surface="subtle"
            placeholder={isZh ? "选择区域" : "Choose region"}
            className="[&_[role=combobox]]:rounded-[var(--tone-radius-md)] [&_[role=combobox]]:border-[var(--tone-border-control)] [&_[role=combobox]]:bg-[var(--tone-bg-surface)]"
            options={
              isZh
                ? [
                    { value: "hnd1", label: "东京 · hnd1（18 ms）" },
                    { value: "sin1", label: "新加坡 · sin1（24 ms）" },
                    { value: "fra1", label: "法兰克福 · fra1（31 ms）" },
                    { value: "sfo1", label: "旧金山 · sfo1（维护中）", disabled: true },
                  ]
                : [
                    { value: "hnd1", label: "Tokyo · hnd1 (18 ms)" },
                    { value: "sin1", label: "Singapore · sin1 (24 ms)" },
                    { value: "fra1", label: "Frankfurt · fra1 (31 ms)" },
                    { value: "sfo1", label: "San Francisco · sfo1 (Maintenance)", disabled: true },
                  ]
            }
          />
        </div>
        <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3 text-[13.5px] text-[var(--tone-ink-muted)]">
          <span>{isZh ? "当前节点" : "Active node"}</span>
          <span className="font-mono font-medium text-[var(--tone-ink)]">{region}</span>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 10. Button Group — Restrained Continuous-Radius Toolbar Group
 * ========================================================================== */

function ButtonGroupDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [view, setView] = React.useState<"list" | "board" | "timeline">("list");

  return (
    <div className="flex flex-col items-center gap-3">
      <ToneButtonGroup attached variant="tinted">
        <ToneButton
          variant="ghost"
          size="sm"
          aria-pressed={view === "list"}
          onClick={() => setView("list")}
        >
          {isZh ? "列表" : "List"}
        </ToneButton>
        <ToneButton
          variant="ghost"
          size="sm"
          aria-pressed={view === "board"}
          onClick={() => setView("board")}
        >
          {isZh ? "看板" : "Board"}
        </ToneButton>
        <ToneButton
          variant="ghost"
          size="sm"
          aria-pressed={view === "timeline"}
          onClick={() => setView("timeline")}
        >
          {isZh ? "时间线" : "Timeline"}
        </ToneButton>
        <ToneButton
          variant="ghost"
          size="icon-sm"
          aria-label={isZh ? "更多视图选项" : "More view options"}
        >
          <MoreHorizontal className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
        </ToneButton>
      </ToneButtonGroup>
    </div>
  );
}

/* ==========================================================================
 * 11. Dialog — Clean Interactive Trigger + Modern Dialog Structure Preview
 * ========================================================================== */

function DialogDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const defaultWorkspaceName = isZh ? "核心产品组" : "Core Platform";
  const [open, setOpen] = React.useState(false);
  const [workspaceName, setWorkspaceName] = React.useState(defaultWorkspaceName);
  const [draft, setDraft] = React.useState(defaultWorkspaceName);
  const [savedNotice, setSavedNotice] = React.useState(false);

  React.useEffect(() => {
    setWorkspaceName((prev) =>
      prev === "核心产品组" || prev === "Core Platform" ? defaultWorkspaceName : prev
    );
    setDraft((prev) =>
      prev === "核心产品组" || prev === "Core Platform" ? defaultWorkspaceName : prev
    );
  }, [defaultWorkspaceName]);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (trimmed) {
      setWorkspaceName(trimmed);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 1800);
    }
    setOpen(false);
  };

  return (
    <div className="w-full max-w-lg space-y-4">
      {/* Inline Modern Dialog Anatomy Preview */}
      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)]">
        <div className="space-y-1 px-5 pt-5 pb-3">
          <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
            {isZh ? "重命名工作区" : "Rename workspace"}
          </h3>
          <p className="text-[14px] leading-relaxed text-[var(--tone-ink-muted)]">
            {isZh ? "将同步更新所有成员的侧边栏名称。" : "Updates the name for all members."}
          </p>
        </div>

        <div className="px-5 py-2">
          <label className="mb-1.5 block text-[14px] font-medium text-[var(--tone-ink)]">
            {isZh ? "工作区名称" : "Workspace name"}
          </label>
          <ToneInput
            locale={locale}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={isZh ? "输入工作区名称" : "Enter workspace name"}
            className="rounded-[var(--tone-radius-md)]"
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3">
          <span className="text-[13px] text-[var(--tone-ink-muted)]">
            {savedNotice
              ? isZh
                ? "已保存"
                : "Saved"
              : isZh
                ? `当前：${workspaceName}`
                : `Current: ${workspaceName}`}
          </span>
          <div className="flex items-center gap-2">
            <ToneButton variant="outline" size="sm" onClick={() => setDraft(workspaceName)}>
              {isZh ? "取消" : "Cancel"}
            </ToneButton>
            <ToneButton variant="primary" size="sm" onClick={handleSave}>
              {isZh ? "保存更改" : "Save changes"}
            </ToneButton>
          </div>
        </div>
      </div>

      {/* Live Modal Trigger Bar */}
      <div className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3">
        <span className="text-[14px] font-medium text-[var(--tone-ink)]">{workspaceName}</span>
        <ToneButton
          variant="secondary"
          size="sm"
          onClick={() => {
            setDraft(workspaceName);
            setOpen(true);
          }}
        >
          {isZh ? "打开模态框" : "Open modal"}
        </ToneButton>
      </div>

      <ToneDialog
        locale={locale}
        open={open}
        surface="solid"
        maxWidth="sm"
        onClose={() => setOpen(false)}
        title={isZh ? "重命名工作区" : "Rename workspace"}
        description={
          isZh ? "将同步更新所有成员的侧边栏名称。" : "Updates the name for all members."
        }
        footer={
          <div className="flex w-full items-center justify-end gap-2">
            <ToneButton variant="outline" size="sm" onClick={() => setOpen(false)}>
              {isZh ? "取消" : "Cancel"}
            </ToneButton>
            <ToneButton variant="primary" size="sm" onClick={handleSave}>
              {isZh ? "保存更改" : "Save changes"}
            </ToneButton>
          </div>
        }
      >
        <div className="space-y-1.5">
          <label className="block text-[14px] font-medium text-[var(--tone-ink)]">
            {isZh ? "工作区名称" : "Workspace name"}
          </label>
          <ToneInput
            locale={locale}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="rounded-[var(--tone-radius-md)]"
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
  const isZh = locale === "zh";

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <ToneButton
        variant="primary"
        size="md"
        onClick={() =>
          toneToast({
            title: isZh ? "更改已保存" : "Changes saved",
            tone: "neutral",
          })
        }
      >
        {isZh ? "默认通知" : "Default toast"}
      </ToneButton>
      <ToneButton
        variant="secondary"
        size="md"
        onClick={() =>
          toneToast({
            title: isZh ? "部署已完成" : "Deployment complete",
            description: "v2.4.0 · hnd1 (18 ms)",
            tone: "success",
          })
        }
      >
        {isZh ? "成功通知" : "Success"}
      </ToneButton>
      <ToneButton
        variant="outline"
        size="md"
        onClick={() =>
          toneToast({
            title: isZh ? "构建校验失败" : "Build check failed",
            description: "src/schema.ts:42",
            tone: "destructive",
          })
        }
      >
        {isZh ? "错误通知" : "Error"}
      </ToneButton>
      <ToneToaster position="top-right" />
    </div>
  );
}

/* ==========================================================================
 * 13. Input — Complete Form Input States with Apple G² Continuous Radius
 * ========================================================================== */

function InputDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [domain, setDomain] = React.useState("docs.acme.dev");
  const [search, setSearch] = React.useState("");
  const [slug, setSlug] = React.useState("Team Space!");

  const slugInvalid = !/^[a-z0-9-]+$/.test(slug);

  return (
    <div className="w-full max-w-md rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
      <div className="space-y-4">
        {/* Default + Label + Leading Icon + Clearable */}
        <div className="space-y-1.5">
          <label
            htmlFor="demo-domain"
            className="block text-[14px] font-medium text-[var(--tone-ink)]"
          >
            {isZh ? "自定义域名" : "Custom domain"}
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
            className="rounded-[var(--tone-radius-md)]"
          />
        </div>

        {/* Search + Trailing Kbd */}
        <div className="space-y-1.5">
          <label
            htmlFor="demo-search"
            className="block text-[14px] font-medium text-[var(--tone-ink)]"
          >
            {isZh ? "快速检索" : "Quick search"}
          </label>
          <ToneInput
            locale={locale}
            id="demo-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leadingIcon={<Search className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />}
            trailing={<ToneKbd>⌘K</ToneKbd>}
            placeholder={isZh ? "搜索项目、成员或部署记录…" : "Search projects or deployments…"}
            className="rounded-[var(--tone-radius-md)]"
          />
        </div>

        {/* Validation Error State */}
        <div className="space-y-1.5">
          <label
            htmlFor="demo-slug"
            className="block text-[14px] font-medium text-[var(--tone-ink)]"
          >
            {isZh ? "工作区标识" : "Workspace slug"}
          </label>
          <ToneInput
            locale={locale}
            id="demo-slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            error={
              slugInvalid
                ? isZh
                  ? "仅支持小写字母、数字和连字符"
                  : "Use lowercase letters, numbers, and hyphens only"
                : null
            }
            placeholder="acme-core"
            className="rounded-[var(--tone-radius-md)]"
          />
        </div>

        {/* Disabled State */}
        <div className="space-y-1.5">
          <label
            htmlFor="demo-org-id"
            className="block text-[14px] font-medium text-[var(--tone-ink-muted)]"
          >
            {isZh ? "组织 ID（只读）" : "Organization ID"}
          </label>
          <ToneInput
            locale={locale}
            id="demo-org-id"
            value="org_01j9x7k2m4"
            disabled
            className="rounded-[var(--tone-radius-md)] font-mono"
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 14. Accordion — Clean Bordered Neutral FAQ
 * ========================================================================== */

function AccordionDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";

  return (
    <div className="w-full max-w-md">
      <ToneAccordion
        variant="bordered"
        defaultValue={["billing"]}
        items={[
          {
            id: "billing",
            title: isZh ? "团队席位如何计费？" : "How are team seats billed?",
            content: isZh
              ? "按月度活跃成员数按天折算计费，随时增减成员均会自动调整下期账单。"
              : "Seats are prorated daily based on active members and adjusted automatically on the next invoice.",
          },
          {
            id: "sso",
            title: isZh
              ? "是否支持 SAML SSO 与自定义域名？"
              : "Do you support SAML SSO and custom domains?",
            content: isZh
              ? "专业版与企业版均支持 SAML 2.0 单点登录、SCIM 目录同步以及无限自定义域名。"
              : "Pro and Enterprise plans include SAML 2.0 SSO, SCIM provisioning, and unlimited custom domains.",
          },
          {
            id: "export",
            title: isZh ? "如何导出历史审计日志？" : "How can I export audit logs?",
            content: isZh
              ? "可在工作区设置中一键导出 CSV / JSON 格式记录，或配置 Webhook 实时转发至 SIEM。"
              : "Export CSV or JSON archives from workspace settings, or stream events via webhooks.",
          },
        ]}
      />
    </div>
  );
}

/* ==========================================================================
 * 15. Popover — Structured Filter Popover
 * ========================================================================== */

function PopoverDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [onlyProd, setOnlyProd] = React.useState(true);
  const [onlyFailed, setOnlyFailed] = React.useState(false);

  const activeCount = (onlyProd ? 1 : 0) + (onlyFailed ? 1 : 0);

  return (
    <div className="flex flex-col items-center gap-3">
      <TonePopover
        locale={locale}
        surface="solid"
        trigger={
          <ToneButton variant="outline" size="md">
            <SlidersHorizontal className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            <span>
              {activeCount > 0
                ? isZh
                  ? `筛选条件 · ${activeCount}`
                  : `Filters · ${activeCount}`
                : isZh
                  ? "筛选条件"
                  : "Filters"}
            </span>
          </ToneButton>
        }
      >
        <div className="w-60 space-y-3 p-1">
          <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] pb-2">
            <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
              {isZh ? "部署筛选" : "Filter deployments"}
            </span>
            <button
              type="button"
              onClick={() => {
                setOnlyProd(false);
                setOnlyFailed(false);
              }}
              className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1 text-[13px] font-medium text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            >
              {isZh ? "重置" : "Reset"}
            </button>
          </div>
          <div className="flex flex-col items-start gap-2.5">
            <ToneCheckbox
              size="sm"
              checked={onlyProd}
              onCheckedChange={setOnlyProd}
              label={isZh ? "仅看生产环境" : "Production only"}
            />
            <ToneCheckbox
              size="sm"
              checked={onlyFailed}
              onCheckedChange={setOnlyFailed}
              label={isZh ? "仅看失败构建" : "Failed builds only"}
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
  const isZh = locale === "zh";
  const [last, setLast] = React.useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-3">
      <ToneDropdownMenu
        locale={locale}
        trigger={
          <ToneButton variant="secondary" size="md">
            <span>{isZh ? "项目操作" : "Project actions"}</span>
            <ChevronDown
              className="size-3.5 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          </ToneButton>
        }
        items={
          isZh
            ? [
                {
                  id: "dup",
                  label: "创建副本",
                  icon: <Copy className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                  shortcut: "⌘D",
                  onSelect: () => setLast("已创建副本"),
                },
                {
                  id: "share",
                  label: "复制链接",
                  icon: <Link2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                  shortcut: "⌘L",
                  onSelect: () => setLast("已复制分享链接"),
                },
                { type: "separator" },
                {
                  id: "archive",
                  label: "归档项目",
                  icon: <Archive className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                  onSelect: () => setLast("已归档项目"),
                },
                {
                  id: "delete",
                  label: "删除项目",
                  icon: <Trash2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                  destructive: true,
                  onSelect: () => setLast("已触发删除确认"),
                },
              ]
            : [
                {
                  id: "dup",
                  label: "Duplicate",
                  icon: <Copy className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                  shortcut: "⌘D",
                  onSelect: () => setLast("Duplicated"),
                },
                {
                  id: "share",
                  label: "Copy link",
                  icon: <Link2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                  shortcut: "⌘L",
                  onSelect: () => setLast("Link copied"),
                },
                { type: "separator" },
                {
                  id: "archive",
                  label: "Archive project",
                  icon: <Archive className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                  onSelect: () => setLast("Archived"),
                },
                {
                  id: "delete",
                  label: "Delete project",
                  icon: <Trash2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                  destructive: true,
                  onSelect: () => setLast("Delete requested"),
                },
              ]
        }
      />
      {last ? <span className="text-[13px] text-[var(--tone-ink-muted)]">{last}</span> : null}
    </div>
  );
}

/* ==========================================================================
 * 17. Badge — Restrained 90/9/1 Neutral & Semantic Status Indicators
 * ========================================================================== */

function BadgeDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";

  return (
    <div className="w-full max-w-md space-y-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
      <div className="space-y-2.5">
        <div className="text-[13px] font-medium text-[var(--tone-ink-muted)]">
          {isZh ? "中性标签" : "Neutral"}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ToneBadge tone="neutral" variant="soft">
            {isZh ? "草稿" : "Draft"}
          </ToneBadge>
          <ToneBadge tone="neutral" variant="outline">
            v2.4.0
          </ToneBadge>
          <ToneBadge tone="default" variant="solid">
            {isZh ? "生产环境" : "Production"}
          </ToneBadge>
          <ToneBadge tone="accent" variant="soft">
            Beta
          </ToneBadge>
        </div>
      </div>

      <div className="h-px bg-[var(--tone-border-subtle)]" />

      <div className="space-y-2.5">
        <div className="text-[13px] font-medium text-[var(--tone-ink-muted)]">
          {isZh ? "状态点" : "Status"}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <ToneBadge variant="plain" tone="success" dot>
            {isZh ? "运行正常" : "Operational"}
          </ToneBadge>
          <ToneBadge variant="plain" tone="warning" dot>
            {isZh ? "构建排队" : "Queued"}
          </ToneBadge>
          <ToneBadge variant="plain" tone="danger" dot>
            {isZh ? "校验失败" : "Failed"}
          </ToneBadge>
          <ToneBadge variant="plain" tone="neutral" dot>
            {isZh ? "已归档" : "Archived"}
          </ToneBadge>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 18. Table — Clean Tabular Deployment Table with Status Dots
 * ========================================================================== */

function TableDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";

  const rows = [
    {
      endpoint: "/v1/deployments",
      region: "hnd1",
      status: "success" as const,
      statusLabel: isZh ? "正常" : "Healthy",
      p95: "18 ms",
    },
    {
      endpoint: "/v1/tokens/verify",
      region: "sin1",
      status: "success" as const,
      statusLabel: isZh ? "正常" : "Healthy",
      p95: "24 ms",
    },
    {
      endpoint: "/v1/webhooks/dispatch",
      region: "fra1",
      status: "warning" as const,
      statusLabel: isZh ? "延迟偏高" : "Degraded",
      p95: "84 ms",
    },
    {
      endpoint: "/v1/exports/audit",
      region: "iad1",
      status: "neutral" as const,
      statusLabel: isZh ? "空闲" : "Idle",
      p95: "31 ms",
    },
  ];

  return (
    <div className="w-full max-w-xl">
      <ToneTable>
        <ToneTableHeader>
          <ToneTableRow>
            <ToneTableHead>{isZh ? "接口路径" : "Endpoint"}</ToneTableHead>
            <ToneTableHead>{isZh ? "区域" : "Region"}</ToneTableHead>
            <ToneTableHead>{isZh ? "状态" : "Status"}</ToneTableHead>
            <ToneTableHead className="text-right">P95</ToneTableHead>
          </ToneTableRow>
        </ToneTableHeader>
        <ToneTableBody>
          {rows.map((row) => (
            <ToneTableRow key={row.endpoint}>
              <ToneTableCell className="font-mono text-[13.5px] text-[var(--tone-ink)]">
                {row.endpoint}
              </ToneTableCell>
              <ToneTableCell className="font-mono text-[13.5px] text-[var(--tone-ink-muted)]">
                {row.region}
              </ToneTableCell>
              <ToneTableCell>
                <ToneBadge variant="plain" tone={row.status} dot>
                  {row.statusLabel}
                </ToneBadge>
              </ToneTableCell>
              <ToneTableCell className="tone-tabular text-right font-mono text-[13.5px] text-[var(--tone-ink-secondary)]">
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
        <ToneButton variant="secondary">Secondary</ToneButton>
        <ToneButton variant="outline">Outline</ToneButton>
        <ToneButton variant="ghost">Ghost</ToneButton>
        <ToneButton variant="destructive">Destructive</ToneButton>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ToneButton variant="secondary" size="sm">Small</ToneButton>
        <ToneButton variant="secondary" size="md">Medium</ToneButton>
        <ToneButton variant="secondary" size="lg">Large</ToneButton>
        <ToneButton
          variant="primary"
          loading={loading}
          className="min-w-[108px]"
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 1400);
          }}
        >
          {loading ? "Saving" : "Save changes"}
        </ToneButton>
        <ToneButton variant="secondary" disabled>Disabled</ToneButton>
      </div>
    </div>
  );
}`,
  },
  "liquid-action-button": {
    Component: ActionButtonDemo,
    source: `import { ToneActionButton } from "@/components/tone/glass";
import { useState } from "react";

export function DeployActionDemo() {
  const [state, setState] = useState<"idle" | "pending" | "success">("idle");
  const deploy = () => {
    setState("pending");
    setTimeout(() => setState("success"), 1100);
  };
  return (
    <ToneActionButton
      variant="primary"
      state={state}
      className="h-9 rounded-[var(--tone-radius-md)] px-4 text-sm font-medium"
      pendingLabel="Deploying…"
      successLabel="Deployed"
      onClick={deploy}
    >
      Deploy production
    </ToneActionButton>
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
      variant="underline"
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
    <ToneCard radius="xl" className="max-w-sm">
      <ToneCardHeader className="flex-col items-stretch justify-start gap-2 p-5 pb-3">
        <ToneBadge variant="outline" tone="neutral" className="w-fit">v2.4</ToneBadge>
        <ToneCardTitle>Unified Token System</ToneCardTitle>
        <ToneCardDescription>
          Updated Sand neutral ramp and contrast tokens.
        </ToneCardDescription>
      </ToneCardHeader>
      <ToneCardFooter className="flex justify-end gap-2 border-t border-[var(--tone-border-subtle)] px-5 py-3">
        <ToneButton variant="outline" size="sm">Cancel</ToneButton>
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

export function ViewToolbarDemo() {
  return (
    <ToneButtonGroup attached variant="tinted">
      <ToneButton variant="ghost" size="sm" aria-pressed>List</ToneButton>
      <ToneButton variant="ghost" size="sm" aria-pressed={false}>Board</ToneButton>
      <ToneButton variant="ghost" size="sm" aria-pressed={false}>Timeline</ToneButton>
    </ToneButtonGroup>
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
        surface="solid"
        maxWidth="sm"
        onClose={() => setOpen(false)}
        title="Rename workspace"
        description="Updates the name for all members."
        footer={
          <div className="flex w-full justify-end gap-2">
            <ToneButton variant="outline" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </ToneButton>
            <ToneButton variant="primary" size="sm" onClick={() => setOpen(false)}>
              Save changes
            </ToneButton>
          </div>
        }
      >
        <ToneInput defaultValue="Core Platform" className="rounded-[var(--tone-radius-md)]" />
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
        defaultValue="docs.acme.dev"
        clearable
        className="rounded-[var(--tone-radius-md)]"
      />
      <ToneInput
        leadingIcon={<Search className="size-3.5" />}
        placeholder="Search projects…"
        className="rounded-[var(--tone-radius-md)]"
      />
      <ToneInput
        defaultValue="Team Space!"
        error="Use lowercase letters, numbers, and hyphens only"
        className="rounded-[var(--tone-radius-md)]"
      />
      <ToneInput
        value="org_01j9x7k2m4"
        disabled
        className="rounded-[var(--tone-radius-md)] font-mono"
      />
    </div>
  );
}`,
  },
  accordion: {
    Component: AccordionDemo,
    source: `import { ToneAccordion } from "@/components/ui/accordion";

export function FaqAccordionDemo() {
  return (
    <ToneAccordion
      variant="bordered"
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
    <TonePopover
      surface="solid"
      trigger={<ToneButton variant="outline">Filters</ToneButton>}
    >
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
    <div className="flex flex-wrap items-center gap-3">
      <ToneBadge tone="neutral" variant="outline">v2.4.0</ToneBadge>
      <ToneBadge variant="plain" tone="success" dot>Operational</ToneBadge>
      <ToneBadge variant="plain" tone="warning" dot>Queued</ToneBadge>
      <ToneBadge variant="plain" tone="danger" dot>Failed</ToneBadge>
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
          <ToneTableHead className="text-right">P95</ToneTableHead>
        </ToneTableRow>
      </ToneTableHeader>
      <ToneTableBody>
        <ToneTableRow>
          <ToneTableCell className="font-mono">/v1/deployments</ToneTableCell>
          <ToneTableCell>
            <ToneBadge variant="plain" tone="success" dot>Healthy</ToneBadge>
          </ToneTableCell>
          <ToneTableCell className="text-right font-mono">18 ms</ToneTableCell>
        </ToneTableRow>
      </ToneTableBody>
    </ToneTable>
  );
}`,
  },
};
