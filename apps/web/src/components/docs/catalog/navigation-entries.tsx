import { ToneSplitPane } from "@registry/systems/brands/tone/modules/patterns";
import {
  ToneAppShell,
  TonePageHeader,
  ToneSettingsSection,
} from "@registry/systems/brands/tone/modules/shells";
import { ToneAccordion } from "@registry/systems/brands/tone/modules/ui/accordion";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneBreadcrumb } from "@registry/systems/brands/tone/modules/ui/breadcrumb";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCollapsible } from "@registry/systems/brands/tone/modules/ui/collapsible";
import { ToneFloatingBar } from "@registry/systems/brands/tone/modules/ui/floating-bar";
import {
  TONE_COMMON_LOCALES,
  ToneLocaleSwitcher,
} from "@registry/systems/brands/tone/modules/ui/locale-switcher";
import { ToneMenubar } from "@registry/systems/brands/tone/modules/ui/menubar";
import { ToneNavigationMenu } from "@registry/systems/brands/tone/modules/ui/navigation-menu";
import { TonePagination } from "@registry/systems/brands/tone/modules/ui/pagination";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSidebarNav } from "@registry/systems/brands/tone/modules/ui/sidebar-nav";
import { ToneStepper } from "@registry/systems/brands/tone/modules/ui/stepper";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { ToneTabPanel, ToneTabs } from "@registry/systems/brands/tone/modules/ui/tabs";
import { ToneToc, type ToneTocItem } from "@registry/systems/brands/tone/modules/ui/toc";
import { ToneTreeView } from "@registry/systems/brands/tone/modules/ui/tree-view";
import type { Locale } from "@tonenote/core";
import { Check, Inbox, LayoutGrid, Settings, Users } from "lucide-react";
import * as React from "react";
import { isChineseLocale, resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import { ALDER_BRAND, ALDER_METRICS, ALDER_TIMESTAMPS } from "./demo-universe";
import {
  AccordionThumb,
  AppShellThumb,
  BreadcrumbThumb,
  CollapsibleThumb,
  FloatingBarThumb,
  LocaleSwitcherThumb,
  MenubarThumb,
  NavigationMenuThumb,
  PageHeaderThumb,
  PaginationThumb,
  SegmentedControlThumb,
  SettingsSectionThumb,
  SidebarNavThumb,
  SplitPaneThumb,
  StepperThumb,
  TabsThumb,
  TocThumb,
  TreeViewThumb,
} from "./thumbnails/data-nav-thumbs";
import type { ComponentDocEntry } from "./types";

function TabsDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const [tab, setTab] = React.useState<"overview" | "tokens" | "api" | "audit">("overview");
  const [size, setSize] = React.useState<"sm" | "md">("sm");
  const [orientation, setOrientation] = React.useState<"horizontal" | "vertical">("horizontal");

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneSegmentedControl
          size="sm"
          value={size}
          onChange={setSize}
          ariaLabel={t("选项卡尺寸", "Tab size")}
          options={[
            { value: "sm", label: "sm" },
            { value: "md", label: "md" },
          ]}
        />
        <ToneSegmentedControl
          size="sm"
          value={orientation}
          onChange={setOrientation}
          ariaLabel={t("排列方向", "Orientation")}
          options={[
            { value: "horizontal", label: t("水平", "Horizontal") },
            { value: "vertical", label: t("垂直", "Vertical") },
          ]}
        />
      </div>

      <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        <ToneTabs
          value={tab}
          onChange={setTab}
          size={size}
          orientation={orientation}
          locale={locale}
          items={[
            { value: "overview", label: t("概览", "Overview") },
            { value: "tokens", label: "Tokens", badge: 12 },
            { value: "api", label: "API" },
            { value: "audit", label: t("审计", "Audit"), disabled: true },
          ]}
        >
          <ToneTabPanel
            value="overview"
            className="grid grid-cols-2 gap-2.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3"
          >
            <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2">
              <div className="tone-tabular text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                99.98%
              </div>
              <span className="mt-1 block h-1.5 w-12 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
            </div>
            <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2">
              <div className="tone-tabular text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                24 ms
              </div>
              <span className="mt-1 block h-1.5 w-10 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
            </div>
          </ToneTabPanel>
          <ToneTabPanel
            value="tokens"
            className="flex items-center gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3"
          >
            <span className="h-7 flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]" />
            <span className="h-7 flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-ink-muted)]" />
            <span className="h-7 flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-border-strong)]" />
            <span className="h-7 flex-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]" />
          </ToneTabPanel>
          <ToneTabPanel
            value="api"
            className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-4 py-3 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]"
          >
            {"<ToneTabs value={tab} onChange={setTab} />"}
          </ToneTabPanel>
          <ToneTabPanel
            value="audit"
            className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-4 py-3 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
          >
            v3.4.2
          </ToneTabPanel>
        </ToneTabs>
      </div>
    </div>
  );
}

const SEGMENTED_RANGE_ORDER = ["day", "week", "month", "year"] as const;

function SegmentedControlDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const [range, setRange] = React.useState<"day" | "week" | "month" | "year">("week");
  const prevIdxRef = React.useRef(SEGMENTED_RANGE_ORDER.indexOf("week"));
  const currIdx = SEGMENTED_RANGE_ORDER.indexOf(range);
  const direction: 1 | -1 = currIdx >= prevIdxRef.current ? 1 : -1;

  const handleRangeChange = (next: "day" | "week" | "month" | "year") => {
    prevIdxRef.current = SEGMENTED_RANGE_ORDER.indexOf(range);
    setRange(next);
  };

  const metrics = {
    day: { value: 8.4, decimals: 1 },
    week: { value: 52.1, decimals: 1 },
    month: { value: 214.6, decimals: 1 },
    year: { value: 1842, decimals: 0 },
  }[range];

  return (
    <div className="flex flex-col items-center gap-5 py-4">
      <div className="tone-tabular text-4xl font-semibold tracking-[-0.04em] text-[var(--tone-ink)] sm:text-5xl">
        <ToneRollingNumber
          value={metrics.value}
          decimals={metrics.decimals}
          trend={direction}
          locale="en"
          suffix="km"
          suffixClassName="ms-1.5 text-lg font-medium tracking-normal text-[var(--tone-ink-muted)]"
        />
      </div>

      <ToneSegmentedControl
        value={range}
        onChange={handleRangeChange}
        ariaLabel={t("时间跨度", "Time range")}
        options={[
          { value: "day", label: t("日", "Day") },
          { value: "week", label: t("周", "Week") },
          { value: "month", label: t("月", "Month") },
          { value: "year", label: t("年", "Year") },
        ]}
      />
    </div>
  );
}

function NavigationMenuDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);

  return (
    <div className="flex w-full max-w-lg items-center justify-between rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-2.5">
      <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
        Tone
      </span>
      <ToneNavigationMenu
        items={[
          {
            id: "system",
            label: t("样式", "Styles"),
            columns: 2,
            links: [
              { title: "Overlay Glass", badge: "v1.0" },
              { title: "Tokens" },
              { title: "Motion" },
              { title: "Icons" },
            ],
          },
          {
            id: "resources",
            label: t("同步与报告", "Sync & Reports"),
            links: [
              { title: t("文档版本历史接口", "Revisions API"), badge: "API" },
              { title: t("Q4 版本发布说明", "Q4 Release Notes") },
            ],
          },
          { id: "releases", label: "v3.4" },
        ]}
      />
    </div>
  );
}

function MenubarDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);

  return (
    <div className="w-full max-w-md rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5">
      <ToneMenubar
        menus={[
          {
            id: "file",
            label: t("文件", "File"),
            items: [
              { id: "new", label: t("新建文件", "New File"), shortcut: "⌘N" },
              { id: "save", label: t("保存", "Save"), shortcut: "⌘S" },
              { type: "separator" },
              { id: "export", label: t("导出 JSON", "Export JSON") },
            ],
          },
          {
            id: "edit",
            label: t("编辑", "Edit"),
            items: [
              { id: "undo", label: t("撤销", "Undo"), shortcut: "⌘Z" },
              { id: "redo", label: t("重做", "Redo"), shortcut: "⇧⌘Z" },
            ],
          },
          {
            id: "view",
            label: t("视图", "View"),
            items: [{ id: "sidebar", label: t("切换侧栏", "Toggle Sidebar"), shortcut: "⌘B" }],
          },
        ]}
      />
    </div>
  );
}

function BreadcrumbDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const [depth, setDepth] = React.useState(3);
  const trail = [
    { label: t("工作区", "Workspace"), onClick: () => setDepth(1) },
    { label: t("组件", "Components"), onClick: () => setDepth(2) },
    { label: "Button" },
  ].slice(0, depth);

  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3">
      <ToneBreadcrumb items={trail} />
      {depth < 3 ? (
        <ToneButton size="sm" variant="secondary" onClick={() => setDepth(3)}>
          {t("恢复路径", "Restore")}
        </ToneButton>
      ) : null}
    </div>
  );
}

function AppShellDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const tMeta = useLocaleCopy("components-meta", locale);
  const [nav, setNav] = React.useState<"overview" | "releases" | "settings">("overview");
  const navItems = [
    { id: "overview" as const, zh: "总览", en: "Overview" },
    { id: "releases" as const, zh: "发布", en: "Releases" },
    { id: "settings" as const, zh: "设置", en: "Settings" },
  ];
  const activeNav = navItems.find((i) => i.id === nav);

  return (
    <div className="min-h-64 w-full overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] sm:h-64">
      <ToneAppShell
        locale={locale}
        contained
        mainAs="div"
        sidebarWidth={172}
        sidebarHeader={
          <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold">
            {tMeta(ALDER_BRAND.zh, ALDER_BRAND.en)}
          </span>
        }
        sidebar={
          <div className="space-y-1 p-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
            {navItems.map((item) => {
              const active = nav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setNav(item.id)}
                  className={[
                    "tone-focus flex w-full cursor-pointer items-center rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-start transition-colors",
                    active
                      ? "tone-nav-item-active"
                      : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {t(item.zh, item.en)}
                </button>
              );
            })}
          </div>
        }
        header={
          <div className="flex w-full min-w-0 items-center justify-between gap-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
            <span className="truncate font-medium text-[var(--tone-ink)]">
              {activeNav ? t(activeNav.zh, activeNav.en) : null}
            </span>
            <ToneBadge tone="success">{t("在线", "Online")}</ToneBadge>
          </div>
        }
      >
        {nav === "overview" ? (
          <div className="grid grid-cols-1 gap-3 p-4 text-[length:calc(14px*var(--tone-font-scale,1))] sm:grid-cols-2">
            <div className="min-w-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">
              <div className="text-[var(--tone-ink-muted)]">
                {t("昨日阅读", "Yesterday's views")}
              </div>
              <div className="tone-tabular mt-1 text-base font-semibold whitespace-nowrap">
                {ALDER_METRICS.yesterdayViewsLabel}
              </div>
            </div>
            <div className="min-w-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">
              <div className="text-[var(--tone-ink-muted)]">
                {t("同步 P95 延迟", "Sync P95 latency")}
              </div>
              <div className="tone-tabular mt-1 text-base font-semibold whitespace-nowrap">
                {ALDER_METRICS.syncP95Ms} ms
              </div>
            </div>
          </div>
        ) : nav === "releases" ? (
          <div className="space-y-2 p-4 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
            <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-3 py-2">
              <span className="truncate">v3.4.2 · handbook-v3</span>
              <span className="shrink-0 font-sans text-[var(--tone-success-ink)]">
                {t("已发布", "Live")}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-3 py-2">
              <span className="truncate">v3.5.0-rc2 · mobile-draft</span>
              <span className="shrink-0 font-sans text-[var(--tone-ink-muted)]">
                {tMeta(ALDER_TIMESTAMPS.yesterday.zh, ALDER_TIMESTAMPS.yesterday.en)}
              </span>
            </div>
          </div>
        ) : (
          <div className="p-4">
            <ToneSwitch defaultChecked label={t("自动保存", "Auto-save")} />
          </div>
        )}
      </ToneAppShell>
    </div>
  );
}

function PaginationDemo({ locale }: { locale: Locale }) {
  const [page, setPage] = React.useState(3);
  return (
    <TonePagination
      page={page}
      pageCount={12}
      totalItems={240}
      pageSize={20}
      onPageChange={setPage}
      locale={locale}
    />
  );
}

function StepperDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const [step, setStep] = React.useState(1);
  const steps = [
    {
      id: "source",
      label: t("选择仓库", "Repository"),
      meta: "GitHub",
    },
    { id: "build", label: t("构建配置", "Build"), meta: "Vite 8" },
    { id: "deploy", label: t("部署上线", "Deploy"), meta: "Workers" },
  ];
  return (
    <div className="w-full max-w-lg space-y-4">
      <ToneStepper currentIndex={step} onStepClick={setStep} steps={steps} />
      <div className="space-y-3 border-t border-[var(--tone-border-subtle)] pt-3.5">
        <ToneStepper variant="card" currentIndex={step} onStepClick={setStep} steps={steps} />
        <ToneStepper variant="compact" currentIndex={step} onStepClick={setStep} steps={steps} />
      </div>
      <div className="flex justify-center gap-2">
        <ToneButton
          variant="secondary"
          size="sm"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          {t("上一步", "Previous")}
        </ToneButton>
        <ToneButton
          size="sm"
          disabled={step === 2}
          onClick={() => setStep((s) => Math.min(2, s + 1))}
        >
          {t("下一步", "Next")}
        </ToneButton>
      </div>
    </div>
  );
}

function TreeViewDemo({ locale }: { locale: Locale }) {
  const [selected, setSelected] = React.useState("button");
  return (
    <div className="w-full max-w-xs">
      <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
        <ToneTreeView
          locale={locale}
          selectedId={selected}
          onSelect={setSelected}
          defaultExpanded={["src", "ui"]}
          nodes={[
            {
              id: "src",
              label: "src",
              kind: "folder",
              children: [
                {
                  id: "ui",
                  label: "ui",
                  kind: "folder",
                  children: [
                    { id: "button", label: "button.tsx", kind: "file", badge: "TSX" },
                    { id: "dialog", label: "dialog.tsx", kind: "file", badge: "TSX" },
                  ],
                },
                { id: "tokens", label: "tone-tokens.css", kind: "file" },
              ],
            },
            { id: "pkg", label: "package.json", kind: "file" },
            { id: "readme", label: "README.md", kind: "file" },
          ]}
        />
      </div>
    </div>
  );
}

function SidebarNavDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const [active, setActive] = React.useState("overview");
  const groups = [
    {
      label: t("工作区", "Workspace"),
      items: [
        {
          id: "inbox",
          label: t("收件箱", "Inbox"),
          icon: <Inbox className="h-3.5 w-3.5" />,
          badge: 4,
        },
        {
          id: "projects",
          label: t("项目", "Projects"),
          icon: <LayoutGrid className="h-3.5 w-3.5" />,
          children: [
            { id: "overview", label: t("概览", "Overview") },
            { id: "audit", label: t("审计", "Audit") },
          ],
        },
        {
          id: "team",
          label: t("成员", "Members"),
          icon: <Users className="h-3.5 w-3.5" />,
        },
        {
          id: "settings",
          label: t("设置", "Settings"),
          icon: <Settings className="h-3.5 w-3.5" />,
        },
      ],
    },
  ];
  return (
    <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
        <ToneSidebarNav activeId={active} onSelect={setActive} groups={groups} />
      </div>
      <ToneSidebarNav variant="inset" activeId={active} onSelect={setActive} groups={groups} />
    </div>
  );
}

function PageHeaderDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const tMeta = useLocaleCopy("components-meta", locale);
  const [releases, setReleases] = React.useState(14);
  return (
    <div className="w-full rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 py-4">
      <TonePageHeader
        headingAs="h2"
        title={t("文档发布记录", "Release history")}
        status={<ToneBadge tone="success">{t("已发布", "Live")}</ToneBadge>}
        meta={`v3.4.${releases} · ${tMeta(ALDER_TIMESTAMPS.todayMorning.zh, ALDER_TIMESTAMPS.todayMorning.en)}`}
        actions={
          <div className="flex gap-2">
            <ToneButton size="sm" onClick={() => setReleases((n) => n + 1)}>
              {t("发布修订", "Publish revision")}
            </ToneButton>
          </div>
        }
      />
    </div>
  );
}

function SettingsSectionDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const [autoSave, setAutoSave] = React.useState(true);
  const [saved, setSaved] = React.useState(false);
  const saveTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full max-w-lg">
      <ToneSettingsSection
        title={t("自动保存", "Auto-save")}
        footer={
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]">
              {saved ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{t("已保存", "Saved")}</span>
                </>
              ) : null}
            </span>
            <ToneButton
              size="sm"
              variant="primary"
              onClick={() => {
                if (saveTimerRef.current !== null) {
                  window.clearTimeout(saveTimerRef.current);
                }
                setSaved(true);
                saveTimerRef.current = window.setTimeout(() => {
                  saveTimerRef.current = null;
                  setSaved(false);
                }, 1500);
              }}
            >
              {t("保存更改", "Save changes")}
            </ToneButton>
          </div>
        }
      >
        <ToneSwitch checked={autoSave} onCheckedChange={setAutoSave} label={t("同步", "Sync")} />
      </ToneSettingsSection>
    </div>
  );
}

function TocDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const [activeId, setActiveId] = React.useState("toc-demo-overview");

  const sections: ReadonlyArray<ToneTocItem> = [
    { id: "toc-demo-overview", title: t("快速概览", "Overview"), depth: 0 },
    { id: "toc-demo-auth", title: t("身份认证与访问令牌", "Authentication"), depth: 1 },
    { id: "toc-demo-limits", title: t("速率限制策略", "Rate Limits"), depth: 1, badge: "v2" },
    { id: "toc-demo-webhooks", title: t("事件回调签名", "Webhooks"), depth: 0 },
  ];

  const current = sections.find((s) => s.id === activeId) ?? sections[0]!;

  return (
    <div className="w-full max-w-xl">
      <div className="grid grid-cols-1 gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 sm:grid-cols-[1fr_196px]">
        <div className="flex flex-col justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">
          <div className="space-y-3">
            <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {current.title}
            </div>
            <div aria-hidden="true" className="space-y-2">
              <span className="block h-1.5 w-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
              <span className="block h-1.5 w-5/6 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border)]" />
              <span className="block h-1.5 w-2/3 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border)]" />
            </div>
          </div>
        </div>

        <ToneToc
          items={sections}
          activeId={activeId}
          onActiveChange={setActiveId}
          mobileTrigger={false}
          locale={locale}
        />
      </div>
    </div>
  );
}

function AccordionDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const [mode, setMode] = React.useState<"single" | "multiple">("single");
  const [openIds, setOpenIds] = React.useState<string[]>(["tokens"]);

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex justify-center">
        <ToneSegmentedControl
          size="sm"
          value={mode}
          onChange={(next) => {
            setMode(next);
            if (next === "single" && openIds.length > 1) {
              setOpenIds(openIds.slice(0, 1));
            }
          }}
          ariaLabel={t("展开模式", "Accordion mode")}
          options={[
            { value: "single", label: t("单开", "Single") },
            { value: "multiple", label: t("多开", "Multiple") },
          ]}
        />
      </div>
      <ToneAccordion
        type={mode}
        value={openIds}
        onValueChange={setOpenIds}
        items={[
          {
            id: "tokens",
            title: t("深色模式", "Dark mode"),
            meta: t("主题", "Theme"),
            content: <span className="font-mono">--tone-bg · --tone-ink · --tone-border</span>,
          },
          {
            id: "base-ui",
            title: t("快捷键", "Shortcuts"),
            meta: t("交互", "Keys"),
            content: <span className="font-mono">Tab · ↑ ↓ · Enter · Esc</span>,
          },
        ]}
      />
    </div>
  );
}

function CollapsibleDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const [open, setOpen] = React.useState(true);

  return (
    <div className="w-full max-w-sm border-y border-[var(--tone-border)]">
      <ToneCollapsible
        open={open}
        onOpenChange={setOpen}
        className="py-1"
        trigger={
          <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            {t("同步输出", "Sync output")}
          </span>
        }
      >
        <div className="space-y-1 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
          <div>✓ handbook-v3 (46)</div>
          <div>✓ checksums matched</div>
          <div>✓ 0.9s · 37 ms P95</div>
        </div>
      </ToneCollapsible>
    </div>
  );
}

function LocaleSwitcherDemo({ locale }: { locale: Locale }) {
  const [selected, setSelected] = React.useState(isChineseLocale(locale) ? "zh" : "en");

  return (
    <div className="flex w-full max-w-lg flex-wrap items-center justify-center gap-3">
      <ToneLocaleSwitcher
        locales={TONE_COMMON_LOCALES}
        value={selected}
        onValueChange={setSelected}
        variant="outline"
        presentation="popover"
        align="start"
        locale={locale}
      />
      <ToneLocaleSwitcher
        locales={TONE_COMMON_LOCALES}
        value={selected}
        onValueChange={setSelected}
        variant="glyph"
        presentation="popover"
        align="start"
        locale={locale}
      />
      <ToneLocaleSwitcher
        locales={TONE_COMMON_LOCALES}
        value={selected}
        onValueChange={setSelected}
        variant="icon"
        presentation="dialog"
        locale={locale}
      />
      <ToneLocaleSwitcher
        locales={TONE_COMMON_LOCALES}
        value={selected}
        onValueChange={setSelected}
        variant="segmented"
        align="start"
        locale={locale}
      />
      <ToneLocaleSwitcher
        locales={TONE_COMMON_LOCALES}
        value={selected}
        onValueChange={setSelected}
        variant="ghost"
        presentation="menu"
        align="start"
        locale={locale}
      />
    </div>
  );
}

export const NAVIGATION_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "tabs",
    name: "Tabs",
    nameZh: "选项卡",
    exportName: "ToneTabs",
    category: "navigation",
    registryItem: "tabs",
    keywords: ["tab", "panel", "navigation", "选项卡", "标签页"],
    code: `import * as React from "react";
import { ToneTabs } from "@/components/ui/tabs";

export function Example() {
  const [tab, setTab] = React.useState("overview");
  return (
    <ToneTabs
      value={tab}
      onChange={setTab}
      items={[
        { value: "overview", label: "Overview" },
        { value: "tokens", label: "Tokens", badge: 12 },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneTabItem>",
        descriptionZh: "选项卡定义。",
        descriptionEn: "Tab definitions.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        descriptionZh: "排列方向（统一采用无槽液态水滴玻璃浮岛）。",
        descriptionEn: "Tab orientation (unified zero-track airy liquid droplet glass capsule).",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"sm"',
        descriptionZh: "尺寸规格。",
        descriptionEn: "Control size.",
      },
    ],
    renderDemo: (locale) => <TabsDemo locale={locale} />,
    renderThumbnail: () => <TabsThumb />,
  },
  {
    slug: "segmented-control",
    name: "Segmented Control",
    nameZh: "分段控制器",
    exportName: "ToneSegmentedControl",
    category: "navigation",
    registryItem: "segmented-control",
    keywords: ["segment", "switch", "spring", "view", "分段", "切换"],
    code: `import * as React from "react";
import { ToneSegmentedControl } from "@/components/ui/segmented-control";

export function Example() {
  const [view, setView] = React.useState<"list" | "board">("board");
  return (
    <ToneSegmentedControl
      value={view}
      onChange={setView}
      options={[
        { value: "list", label: "List" },
        { value: "board", label: "Board" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "options",
        type: "ReadonlyArray<ToneSegmentedOption>",
        descriptionZh: "分段选项数组。",
        descriptionEn: "Segmented options.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"sm"',
        descriptionZh: "分段尺寸规格（唯一零轨液态水滴玻璃胶囊形态）。",
        descriptionEn: "Control size for the unified zero-track liquid droplet glass capsule.",
      },
      {
        name: "fullWidth",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "撑满父容器并等分选项宽度。",
        descriptionEn: "Stretch to fill the parent width evenly.",
      },
    ],
    renderDemo: (locale) => <SegmentedControlDemo locale={locale} />,
    renderThumbnail: () => <SegmentedControlThumb />,
  },
  {
    slug: "navigation-menu",
    name: "Navigation Menu",
    nameZh: "顶部导航菜单",
    exportName: "ToneNavigationMenu",
    category: "navigation",
    registryItem: "navigation-menu",
    keywords: ["navbar", "mega", "menu", "header", "导航菜单"],
    code: `import { ToneNavigationMenu } from "@/components/ui/navigation-menu";

export function Example() {
  return (
    <ToneNavigationMenu
      items={[
        {
          id: "system",
          label: "System",
          columns: 2,
          links: [
            { title: "Tokens", href: "#tokens" },
            { title: "Components", href: "#components" },
          ],
        },
        { id: "changelog", label: "v2.0", href: "#v2" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneNavigationMenuItem>",
        descriptionZh: "顶栏与下拉分组定义。",
        descriptionEn: "Top-level navigation items.",
      },
      {
        name: "ariaLabel",
        type: "string",
        descriptionZh: "导航区无障碍标签。",
        descriptionEn: "Accessible nav label.",
      },
    ],
    renderDemo: (locale) => <NavigationMenuDemo locale={locale} />,
    renderThumbnail: () => <NavigationMenuThumb />,
  },
  {
    slug: "menubar",
    name: "Menubar",
    nameZh: "应用菜单栏",
    exportName: "ToneMenubar",
    category: "navigation",
    registryItem: "menubar",
    keywords: ["desktop", "file", "edit", "menu", "菜单栏"],
    code: `import { ToneMenubar } from "@/components/ui/menubar";

export function Example() {
  return (
    <ToneMenubar
      menus={[
        {
          id: "file",
          label: "File",
          items: [
            { id: "new", label: "New File", shortcut: "⌘N" },
            { id: "save", label: "Save", shortcut: "⌘S" },
          ],
        },
        {
          id: "edit",
          label: "Edit",
          items: [{ id: "undo", label: "Undo", shortcut: "⌘Z" }],
        },
      ]}
    />
  );
}`,
    props: [
      {
        name: "menus",
        type: "ReadonlyArray<ToneMenubarMenu>",
        descriptionZh: "菜单栏一级分组与下拉项。",
        descriptionEn: "Top-level menus.",
      },
      {
        name: "loopFocus",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "左右方向键循环切换菜单。",
        descriptionEn: "Loop keyboard focus across menus.",
      },
    ],
    renderDemo: (locale) => <MenubarDemo locale={locale} />,
    renderThumbnail: () => <MenubarThumb />,
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    nameZh: "面包屑",
    exportName: "ToneBreadcrumb",
    category: "navigation",
    registryItem: "breadcrumb",
    keywords: ["path", "trail", "hierarchy", "面包屑", "路径"],
    code: `import { ToneBreadcrumb } from "@/components/ui/breadcrumb";

export function Example() {
  return (
    <ToneBreadcrumb
      items={[
        { label: "Workspace", href: "#ws" },
        { label: "Components", href: "#comp" },
        { label: "Button" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<{ label: string; href?: string; onClick?: () => void }>",
        descriptionZh: "路径层级数组。",
        descriptionEn: "Breadcrumb trail items.",
      },
      {
        name: "className",
        type: "string",
        descriptionZh: "自定义外容器样式。",
        descriptionEn: "Optional class name.",
      },
    ],
    renderDemo: (locale) => <BreadcrumbDemo locale={locale} />,
    renderThumbnail: () => <BreadcrumbThumb />,
  },
  {
    slug: "pagination",
    name: "Pagination",
    nameZh: "分页",
    exportName: "TonePagination",
    category: "navigation",
    registryItem: "pagination",
    keywords: ["pager", "page", "table", "分页器"],
    code: `import * as React from "react";
import { TonePagination } from "@/components/ui/pagination";

export function Example() {
  const [page, setPage] = React.useState(3);
  return <TonePagination page={page} pageCount={12} onPageChange={setPage} />;
}`,
    props: [
      {
        name: "page",
        type: "number",
        descriptionZh: "当前页码（从 1 开始）。",
        descriptionEn: "1-based current page.",
      },
      {
        name: "pageCount",
        type: "number",
        descriptionZh: "总页数。",
        descriptionEn: "Total pages.",
      },
    ],
    renderDemo: (locale) => <PaginationDemo locale={locale} />,
    renderThumbnail: () => <PaginationThumb />,
  },
  {
    slug: "accordion",
    name: "Accordion",
    nameZh: "手风琴",
    exportName: "ToneAccordion",
    category: "navigation",
    registryItem: "accordion",
    keywords: ["collapse", "faq", "disclosure", "手风琴", "折叠面板"],
    code: `import { ToneAccordion } from "@/components/ui/accordion";

export function Example() {
  return (
    <ToneAccordion
      defaultValue={["tokens"]}
      items={[
        { id: "tokens", title: "CSS Tokens", content: "All colors derive from --tone-* variables." },
        { id: "cli", title: "CLI Install", content: "Copy components directly into your codebase." },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneAccordionItem>",
        descriptionZh: "折叠项数组。",
        descriptionEn: "Accordion panels.",
      },
      {
        name: "type",
        type: '"single" | "multiple"',
        defaultValue: '"single"',
        descriptionZh: "单开或多开模式。",
        descriptionEn: "Single or multiple expanded.",
      },
    ],
    renderDemo: (locale) => <AccordionDemo locale={locale} />,
    renderThumbnail: () => <AccordionThumb />,
  },
  {
    slug: "collapsible",
    name: "Collapsible",
    nameZh: "折叠容器",
    exportName: "ToneCollapsible",
    category: "navigation",
    registryItem: "collapsible",
    keywords: ["disclosure", "expand", "toggle", "折叠", "展开"],
    code: `import { ToneCollapsible } from "@/components/ui/collapsible";

export function Example() {
  return (
    <ToneCollapsible defaultOpen trigger={<span>Build logs (3)</span>}>
      <div className="font-mono text-sm">vite build finished in 1.4s</div>
    </ToneCollapsible>
  );
}`,
    props: [
      {
        name: "trigger",
        type: "React.ReactNode",
        descriptionZh: "折叠触发标题。",
        descriptionEn: "Trigger element.",
      },
      {
        name: "defaultOpen",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "初始是否展开。",
        descriptionEn: "Initial open state.",
      },
    ],
    renderDemo: (locale) => <CollapsibleDemo locale={locale} />,
    renderThumbnail: () => <CollapsibleThumb />,
  },
  {
    slug: "stepper",
    name: "Stepper",
    nameZh: "步骤条",
    exportName: "ToneStepper",
    category: "navigation",
    registryItem: "stepper",
    keywords: ["wizard", "steps", "flow", "progress", "步骤条", "流程"],
    code: `import { ToneStepper } from "@/components/ui/stepper";

export function Example() {
  return (
    <ToneStepper
      currentIndex={1}
      steps={[
        { id: "repo", label: "Repository" },
        { id: "build", label: "Build" },
        { id: "deploy", label: "Deploy" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "steps",
        type: "ReadonlyArray<ToneStepperStep>",
        descriptionZh: "步骤数组。",
        descriptionEn: "Step definitions.",
      },
      {
        name: "currentIndex",
        type: "number",
        descriptionZh: "当前激活索引（从 0 开始）。",
        descriptionEn: "0-based active index.",
      },
    ],
    renderDemo: (locale) => <StepperDemo locale={locale} />,
    renderThumbnail: () => <StepperThumb />,
  },
  {
    slug: "tree-view",
    name: "Tree View",
    nameZh: "树形目录",
    exportName: "ToneTreeView",
    category: "navigation",
    registryItem: "tree-view",
    keywords: ["file", "folder", "explorer", "hierarchy", "树形", "文件树"],
    code: `import { ToneTreeView } from "@/components/ui/tree-view";

export function Example() {
  return (
    <ToneTreeView
      defaultExpanded={["src"]}
      nodes={[
        {
          id: "src",
          label: "src",
          kind: "folder",
          children: [{ id: "btn", label: "button.tsx", kind: "file" }],
        },
      ]}
    />
  );
}`,
    props: [
      {
        name: "nodes",
        type: "ReadonlyArray<ToneTreeNode>",
        descriptionZh: "递归节点树。",
        descriptionEn: "Hierarchical tree nodes.",
      },
      {
        name: "selectedId",
        type: "string",
        descriptionZh: "当前选中节点 ID。",
        descriptionEn: "Selected node ID.",
      },
      {
        name: "renderIcon",
        type: "(node, state) => ReactNode",
        descriptionZh:
          "自定义节点图标渲染器；未传时文件模式自动按文件名匹配内置 ToneFileIcon 语义图标。",
        descriptionEn:
          "Custom icon renderer; defaults to auto-assigned ToneFileIcon semantic file icons in files mode.",
      },
    ],
    renderDemo: (locale) => <TreeViewDemo locale={locale} />,
    renderThumbnail: () => <TreeViewThumb />,
  },
  {
    slug: "sidebar-nav",
    name: "Sidebar Nav",
    nameZh: "侧边导航",
    exportName: "ToneSidebarNav",
    category: "navigation",
    registryItem: "sidebar-nav",
    keywords: ["sidebar", "menu", "workspace", "nav", "侧边栏"],
    code: `import * as React from "react";
import { ToneSidebarNav } from "@/components/ui/sidebar-nav";

export function Example() {
  const [active, setActive] = React.useState("inbox");
  return (
    <ToneSidebarNav
      activeId={active}
      onSelect={setActive}
      groups={[{ label: "Workspace", items: [{ id: "inbox", label: "Inbox", badge: 4 }] }]}
    />
  );
}`,
    props: [
      {
        name: "groups",
        type: "ReadonlyArray<ToneSidebarNavGroup>",
        descriptionZh: "导航分组配置。",
        descriptionEn: "Navigation groups.",
      },
      {
        name: "collapsed",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "收起为纯图标模式。",
        descriptionEn: "Icon-only collapsed mode.",
      },
    ],
    renderDemo: (locale) => <SidebarNavDemo locale={locale} />,
    renderThumbnail: () => <SidebarNavThumb />,
  },
  {
    slug: "split-pane",
    name: "Split Pane",
    nameZh: "可拖拽分栏",
    exportName: "ToneSplitPane",
    category: "navigation",
    registryItem: "patterns",
    keywords: ["resizable", "panels", "layout", "splitter", "分栏", "拖拽面板"],
    wideStage: true,
    code: `import { ToneSplitPane } from "@/components/tone/patterns";

export function Example() {
  return (
    <ToneSplitPane
      defaultRatio={0.38}
      className="h-56 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]"
      first={<div className="p-4 text-sm">Navigator</div>}
      second={<div className="p-4 text-sm">Editor</div>}
    />
  );
}`,
    props: [
      {
        name: "defaultRatio",
        type: "number",
        defaultValue: "0.5",
        descriptionZh: "初始分栏比例（0–1）。",
        descriptionEn: "Initial split ratio.",
      },
      {
        name: "direction",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        descriptionZh: "分割方向。",
        descriptionEn: "Split orientation.",
      },
    ],
    renderDemo: (locale) => (
      <ToneSplitPane
        locale={locale}
        defaultRatio={0.36}
        className="h-52 w-full rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
        first={
          <div className="flex h-full flex-col p-4 text-[length:calc(14px*var(--tone-font-scale,1))]">
            <div className="font-medium text-[var(--tone-ink)]">
              {resolveLocaleCopy(locale, "components-nav", "左侧面板", "Left pane")}
            </div>
          </div>
        }
        second={
          <div className="flex h-full flex-col bg-[var(--tone-bg-subtle)]/40 p-4 text-[length:calc(14px*var(--tone-font-scale,1))]">
            <div className="font-medium text-[var(--tone-ink)]">
              {resolveLocaleCopy(locale, "components-nav", "主编辑区", "Main canvas")}
            </div>
          </div>
        }
      />
    ),
    renderThumbnail: () => <SplitPaneThumb />,
  },
  {
    slug: "app-shell",
    name: "App Shell",
    nameZh: "应用框架",
    exportName: "ToneAppShell",
    category: "navigation",
    registryItem: "shells",
    keywords: ["layout", "workspace", "frame", "sidebar", "应用外壳", "框架"],
    wideStage: true,
    code: `import { ToneAppShell } from "@/components/tone/shells";

export function Example() {
  return (
    <ToneAppShell
      contained
      sidebarHeader={<span className="text-sm font-semibold">Tone</span>}
      sidebar={<div className="text-sm">Nav items</div>}
      header={<div className="text-sm font-medium">Overview</div>}
    >
      <div className="p-4 text-sm">Main content</div>
    </ToneAppShell>
  );
}`,
    props: [
      {
        name: "sidebar",
        type: "React.ReactNode",
        descriptionZh: "左侧导航内容。",
        descriptionEn: "Sidebar slot.",
      },
      {
        name: "contained",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "适配内嵌容器而非全屏视口。",
        descriptionEn: "Contain inside parent box.",
      },
    ],
    renderDemo: (locale) => <AppShellDemo locale={locale} />,
    renderThumbnail: () => <AppShellThumb />,
  },
  {
    slug: "page-header",
    name: "Page Header",
    nameZh: "页头",
    exportName: "TonePageHeader",
    category: "navigation",
    registryItem: "shells",
    keywords: ["header", "title", "actions", "breadcrumb", "页头"],
    wideStage: true,
    code: `import { TonePageHeader } from "@/components/tone/shells";
import { ToneBadge } from "@/components/ui/badge";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <TonePageHeader
      title="Release history"
      status={<ToneBadge tone="success">Live</ToneBadge>}
      meta="Today 09:14"
      actions={<ToneButton size="sm">Publish revision</ToneButton>}
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "React.ReactNode",
        descriptionZh: "页面主标题。",
        descriptionEn: "Page title.",
      },
      {
        name: "actions",
        type: "React.ReactNode",
        descriptionZh: "右侧操作按钮区。",
        descriptionEn: "Trailing action controls.",
      },
    ],
    renderDemo: (locale) => <PageHeaderDemo locale={locale} />,
    renderThumbnail: () => <PageHeaderThumb />,
  },
  {
    slug: "settings-section",
    name: "Settings Section",
    nameZh: "设置区块",
    exportName: "ToneSettingsSection",
    category: "navigation",
    registryItem: "shells",
    keywords: ["preferences", "config", "form", "panel", "设置卡片"],
    code: `import { ToneSettingsSection } from "@/components/tone/shells";
import { ToneSwitch } from "@/components/ui/switch";

export function Example() {
  return (
    <ToneSettingsSection title="Auto-save">
      <ToneSwitch defaultChecked label="Enable cloud sync" />
    </ToneSettingsSection>
  );
}`,
    props: [
      {
        name: "title",
        type: "React.ReactNode",
        descriptionZh: "设置项标题。",
        descriptionEn: "Section title.",
      },
      {
        name: "footer",
        type: "React.ReactNode",
        descriptionZh: "底部保存操作条。",
        descriptionEn: "Optional footer action bar.",
      },
    ],
    renderDemo: (locale) => <SettingsSectionDemo locale={locale} />,
    renderThumbnail: () => <SettingsSectionThumb />,
  },
  {
    slug: "toc",
    name: "Table of Contents",
    nameZh: "文档目录",
    exportName: "ToneToc",
    category: "navigation",
    registryItem: "toc",
    keywords: ["outline", "scrollspy", "headings", "anchor", "docs", "目录", "大纲", "滚动监听"],
    wideStage: true,
    code: `import { ToneToc } from "@/components/ui/toc";

export function Example() {
  return (
    <ToneToc
      items={[
        { id: "overview", title: "Overview", depth: 0 },
        { id: "auth", title: "Authentication", depth: 1 },
        { id: "rate-limits", title: "Rate Limits", depth: 1, badge: "v2" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneTocItem>",
        descriptionZh: "显式目录大纲项；省略时自动扫描 containerRef 或文档标题。",
        descriptionEn: "Explicit outline items; auto-scans DOM headings when omitted.",
      },
      {
        name: "activeId",
        type: "string",
        descriptionZh: "受控当前激活锚点 ID。",
        descriptionEn: "Controlled active heading ID.",
      },
      {
        name: "onActiveChange",
        type: "(id: string) => void",
        descriptionZh: "ScrollSpy 或点击切换章节时的回调。",
        descriptionEn: "Callback fired when active heading changes.",
      },
      {
        name: "containerRef",
        type: "React.RefObject<HTMLElement | null>",
        descriptionZh: "自动扫描标题时的目标容器引用。",
        descriptionEn: "Root container ref used for automatic heading discovery.",
      },
      {
        name: "scrollOffset",
        type: "number",
        defaultValue: "80",
        descriptionZh: "点击跳转时为吸顶导航预留的像素偏移。",
        descriptionEn: "Top scroll offset in pixels to account for sticky headers.",
      },
      {
        name: "mobileTrigger",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "移动端自动渲染吸顶玻璃大纲入口与底部抽屉。",
        descriptionEn:
          "Show sticky Overlay Glass mobile trigger and bottom sheet on small viewports.",
      },
    ],
    renderDemo: (locale) => <TocDemo locale={locale} />,
    renderThumbnail: () => <TocThumb />,
  },
  {
    slug: "locale-switcher",
    name: "Locale Switcher",
    nameZh: "语言切换器",
    exportName: "ToneLocaleSwitcher",
    category: "navigation",
    registryItem: "locale-switcher",
    keywords: [
      "locale",
      "language",
      "i18n",
      "switcher",
      "rtl",
      "globe",
      "语言",
      "语言切换",
      "多语言",
      "国际化",
    ],
    code: `import { ToneLocaleSwitcher } from "@/components/ui/locale-switcher";
import { useState } from "react";

export function Example() {
  const [locale, setLocale] = useState("zh");
  return (
    <div className="flex items-center gap-2">
      <ToneLocaleSwitcher value={locale} onValueChange={setLocale} presentation="popover" />
      <ToneLocaleSwitcher value={locale} onValueChange={setLocale} variant="icon" presentation="dialog" />
      <ToneLocaleSwitcher value={locale} onValueChange={setLocale} variant="segmented" />
    </div>
  );
}`,
    props: [
      {
        name: "locales",
        type: "ReadonlyArray<ToneLocaleOption>",
        defaultValue: "TONE_COMMON_LOCALES",
        descriptionZh: "可选语言列表，自动展示原生语言名与单色键帽字形（简/Aa/あ/한/ع）。",
        descriptionEn:
          "Locale options rendered with native endonyms, sculpted script-glyph keycaps, and automatic lang/dir.",
      },
      {
        name: "value",
        type: "string",
        descriptionZh: "当前受控选中的语言代码。",
        descriptionEn: "Controlled active locale code.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        descriptionZh: "用户切换语言时触发。",
        descriptionEn: "Callback fired when a locale is selected.",
      },
      {
        name: "variant",
        type: '"outline" | "ghost" | "icon" | "glyph" | "segmented" | "inline"',
        defaultValue: '"outline"',
        descriptionZh: "入口形态：描边、幽灵、纯地球图标、字形键帽、分段直切或内联网格。",
        descriptionEn:
          "Trigger/surface form: outline, ghost, icon globe, glyph keycap, segmented pill, or inline grid.",
      },
      {
        name: "presentation",
        type: '"dialog" | "popover" | "menu"',
        defaultValue: '"dialog"',
        descriptionZh: "浮层形态：居中轻弹窗、贴靠下拉卡片（非遮罩）或紧凑单列菜单。",
        descriptionEn:
          "Overlay presentation: centered glass dialog, anchored non-modal dropdown popover, or compact menu.",
      },
      {
        name: "columns",
        type: '"auto" | 1 | 2 | 3',
        defaultValue: '"auto"',
        descriptionZh: "网格列数（auto 模式下 10 语种排为无孤行 2 列，超 10 语种自动 3 列）。",
        descriptionEn:
          "Grid column count (auto uses balanced 2 columns up to 10 locales, 3 above).",
      },
      {
        name: "showGlyph",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "是否显示前置单色原生书写字形键帽。",
        descriptionEn: "Show leading monochrome native script-glyph keycaps.",
      },
      {
        name: "showSubtitle",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "是否在母语名下方展示 option.subtitle 双语辅助名。",
        descriptionEn: "Show optional secondary subtitle beneath each native endonym.",
      },
      {
        name: "searchable",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "仅在超长语言列表（15+ 语种）时按需开启搜索过滤。",
        descriptionEn: "Opt-in search input for large 15+ locale catalogs.",
      },
    ],
    renderDemo: (locale) => <LocaleSwitcherDemo locale={locale} />,
    renderThumbnail: () => <LocaleSwitcherThumb />,
  },
  {
    slug: "floating-bar",
    name: "Floating Bar",
    nameZh: "悬浮操作条",
    exportName: "ToneFloatingBar",
    category: "navigation",
    registryItem: "floating-bar",
    keywords: ["floating", "selection", "dock", "batch", "action", "bar", "悬浮操作条", "批量操作"],
    code: `import { ToneFloatingBar } from "@/components/ui/floating-bar";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneFloatingBar open count={3} label="selected" onClear={() => {}}>
      <ToneButton size="sm" variant="secondary">Archive</ToneButton>
    </ToneFloatingBar>
  );
}`,
    props: [
      {
        name: "open",
        type: "boolean",
        descriptionZh: "控制悬浮操作条显示/退场。",
        descriptionEn: "Controls visibility of the floating action bar.",
      },
      {
        name: "count",
        type: "number",
        descriptionZh: "选中项数量（使用滚动数字过渡）。",
        descriptionEn: "Selected item count with rolling digit transition.",
      },
      {
        name: "label",
        type: "string",
        descriptionZh: "数量旁的状态文案。",
        descriptionEn: "Supporting label next to the selection count.",
      },
      {
        name: "position",
        type: '"inline" | "fixed"',
        defaultValue: '"inline"',
        descriptionZh: "行内演示或底部固定浮层。",
        descriptionEn: "Inline container or fixed viewport dock.",
      },
    ],
    renderDemo: (locale) => <FloatingBarDemo locale={locale} />,
    renderThumbnail: () => <FloatingBarThumb />,
  },
];

function FloatingBarDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-nav", locale);
  const [count, setCount] = React.useState(3);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        <ToneButton size="sm" variant="secondary" onClick={() => setCount((c) => c + 1)}>
          {t("增加选中", "Add item")}
        </ToneButton>
        {count === 0 ? (
          <ToneButton size="sm" variant="secondary" onClick={() => setCount(3)}>
            {t("重新显示", "Restore bar")}
          </ToneButton>
        ) : null}
      </div>
      <ToneFloatingBar
        open={count > 0}
        count={count}
        label={t("项已选", "selected")}
        onClear={() => setCount(0)}
        locale={locale}
      >
        <ToneButton size="xs" variant="secondary" onClick={() => setCount(0)}>
          {t("归档", "Archive")}
        </ToneButton>
      </ToneFloatingBar>
    </div>
  );
}
