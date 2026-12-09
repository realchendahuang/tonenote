import { FileIcon } from "@react-symbols/icons/utils";
import {
  ToneAppShell,
  TonePageHeader,
  ToneSettingsSection,
  ToneSplitPane,
} from "@registry/systems/brands/tone/extensions";
import {
  ToneAccordion,
  ToneBadge,
  ToneBreadcrumb,
  ToneButton,
  ToneCollapsible,
  ToneMenubar,
  ToneNavigationMenu,
  TonePagination,
  ToneRollingNumber,
  ToneSegmentedControl,
  ToneSidebarNav,
  ToneStepper,
  ToneSwitch,
  ToneTabs,
  ToneToc,
  ToneTreeView,
  type ToneTocItem,
  type ToneTocVariant,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import { Check, ChevronDown, Folder, Inbox, LayoutGrid, Settings, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

function TabsDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"overview" | "tokens" | "api">("overview");
  const [variant, setVariant] = React.useState<"underline" | "pill">("pill");

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex items-center justify-between gap-2">
        <ToneTabs
          value={tab}
          onChange={setTab}
          variant={variant}
          items={[
            { value: "overview", label: isZh ? "概览" : "Overview" },
            { value: "tokens", label: "Tokens", badge: 12 },
            { value: "api", label: "API" },
          ]}
        />
        <ToneButton
          size="sm"
          variant="ghost"
          onClick={() => setVariant((v) => (v === "underline" ? "pill" : "underline"))}
        >
          {variant}
        </ToneButton>
      </div>
      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 text-xs text-[var(--tone-ink-secondary)]">
        {tab === "overview"
          ? isZh
            ? "概览面板：展示模块结构与核心指标。"
            : "Overview panel: module summary and core metrics."
          : tab === "tokens"
            ? isZh
              ? "12 个语义化 CSS 自定义变量实时生效。"
              : "12 semantic CSS custom properties active."
            : isZh
              ? "完整 TypeScript 泛型 Props 定义。"
              : "Full TypeScript generic prop contracts."}
      </div>
    </div>
  );
}

const SEGMENTED_RANGE_ORDER = ["day", "week", "month", "year"] as const;

function SegmentedControlDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [range, setRange] = React.useState<"day" | "week" | "month" | "year">("week");
  const prevIdxRef = React.useRef(SEGMENTED_RANGE_ORDER.indexOf("week"));
  const currIdx = SEGMENTED_RANGE_ORDER.indexOf(range);
  const direction: 1 | -1 = currIdx >= prevIdxRef.current ? 1 : -1;

  const handleRangeChange = (next: "day" | "week" | "month" | "year") => {
    prevIdxRef.current = SEGMENTED_RANGE_ORDER.indexOf(range);
    setRange(next);
  };

  const metrics = {
    day: { value: 8.4, decimals: 1, caption: isZh ? "今日里程" : "Distance today" },
    week: { value: 52.1, decimals: 1, caption: isZh ? "本周里程" : "Distance this week" },
    month: { value: 214.6, decimals: 1, caption: isZh ? "本月里程" : "Distance this month" },
    year: { value: 1842, decimals: 0, caption: isZh ? "今年累计" : "Distance this year" },
  }[range];

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="flex flex-col items-center text-center">
        <div className="tone-tabular text-4xl font-bold tracking-[-0.04em] text-[var(--tone-ink)] sm:text-5xl">
          <ToneRollingNumber
            value={metrics.value}
            decimals={metrics.decimals}
            trend={direction}
            locale="en"
            suffix="km"
            suffixClassName="ml-1.5 text-lg font-medium tracking-normal text-[var(--tone-ink-muted)]"
          />
        </div>
        <div className="relative mt-1 h-4 overflow-hidden text-xs text-[var(--tone-ink-muted)]">
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              key={range}
              initial={{ opacity: 0, x: direction * 8, filter: "blur(2px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: direction * -8, filter: "blur(2px)" }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="inline-block whitespace-nowrap"
            >
              {metrics.caption}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <ToneSegmentedControl
        rounded="pill"
        value={range}
        onChange={handleRangeChange}
        ariaLabel={isZh ? "时间跨度" : "Time range"}
        options={[
          { value: "day", label: isZh ? "日" : "Day" },
          { value: "week", label: isZh ? "周" : "Week" },
          { value: "month", label: isZh ? "月" : "Month" },
          { value: "year", label: isZh ? "年" : "Year" },
        ]}
      />
    </div>
  );
}

function NavigationMenuDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [activeTarget, setActiveTarget] = React.useState("Tokens");

  return (
    <div className="w-full max-w-lg rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-4 py-2.5">
        <span className="text-xs font-semibold text-[var(--tone-ink)]">Tone</span>
        <ToneNavigationMenu
          items={[
            {
              id: "system",
              label: isZh ? "样式" : "Styles",
              columns: 2,
              links: [
                {
                  title: "Liquid Glass",
                  badge: "v12",
                  description: isZh ? "通透的毛玻璃表面效果" : "Translucent glass surfaces",
                  onSelect: () => setActiveTarget("Liquid Glass"),
                },
                {
                  title: "Tokens",
                  description: isZh ? "明暗配色、圆角与字体" : "Colors, radius & typography",
                  onSelect: () => setActiveTarget("Tokens"),
                },
                {
                  title: "Motion",
                  description: isZh ? "自然跟手的弹簧过渡" : "Natural spring transitions",
                  onSelect: () => setActiveTarget("Motion"),
                },
                {
                  title: "Icons",
                  description: isZh ? "24 款微动效图标" : "24 animated icons",
                  onSelect: () => setActiveTarget("Icons"),
                },
              ],
            },
            {
              id: "resources",
              label: isZh ? "协议与资源" : "Resources",
              links: [
                {
                  title: "Registry JSON",
                  badge: "API",
                  description: "/r/tone/registry.json",
                  onSelect: () => setActiveTarget("/r/tone/registry.json"),
                },
                {
                  title: "llms.txt",
                  description: "/llms.txt",
                  onSelect: () => setActiveTarget("/llms.txt"),
                },
              ],
            },
            { id: "releases", label: "v12.0", onSelect: () => setActiveTarget("Changelog v12.0") },
          ]}
        />
      </div>
      <div className="flex items-center justify-between px-4 py-3 text-xs">
        <span className="text-[var(--tone-ink-muted)]">
          {isZh ? "当前导航路由" : "Active destination"}
        </span>
        <span className="font-mono font-medium text-[var(--tone-ink)]">{activeTarget}</span>
      </div>
    </div>
  );
}

function MenubarDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [lastCmd, setLastCmd] = React.useState("File → Ready");

  return (
    <div className="w-full max-w-md overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
      <div className="border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
        <ToneMenubar
          menus={[
            {
              id: "file",
              label: isZh ? "文件" : "File",
              items: [
                {
                  id: "new",
                  label: isZh ? "新建文件" : "New File",
                  shortcut: "⌘N",
                  onSelect: () => setLastCmd("File → New (⌘N)"),
                },
                {
                  id: "save",
                  label: isZh ? "保存" : "Save",
                  shortcut: "⌘S",
                  onSelect: () => setLastCmd("File → Save (⌘S)"),
                },
                { type: "separator" },
                {
                  id: "export",
                  label: isZh ? "导出 JSON" : "Export JSON",
                  onSelect: () => setLastCmd("File → Export JSON"),
                },
              ],
            },
            {
              id: "edit",
              label: isZh ? "编辑" : "Edit",
              items: [
                {
                  id: "undo",
                  label: isZh ? "撤销" : "Undo",
                  shortcut: "⌘Z",
                  onSelect: () => setLastCmd("Edit → Undo"),
                },
                {
                  id: "redo",
                  label: isZh ? "重做" : "Redo",
                  shortcut: "⇧⌘Z",
                  onSelect: () => setLastCmd("Edit → Redo"),
                },
              ],
            },
            {
              id: "view",
              label: isZh ? "视图" : "View",
              items: [
                {
                  id: "sidebar",
                  label: isZh ? "切换侧栏" : "Toggle Sidebar",
                  shortcut: "⌘B",
                  onSelect: () => setLastCmd("View → Toggle Sidebar"),
                },
              ],
            },
          ]}
        />
      </div>
      <div className="flex items-center justify-between px-4 py-3 font-mono text-xs">
        <span className="text-[var(--tone-ink-faint)]">status</span>
        <span className="text-[var(--tone-ink)]">{lastCmd}</span>
      </div>
    </div>
  );
}

function BreadcrumbDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [depth, setDepth] = React.useState(3);
  const trail = [
    { label: isZh ? "工作区" : "Workspace", onClick: () => setDepth(1) },
    { label: isZh ? "组件" : "Components", onClick: () => setDepth(2) },
    { label: "Button" },
  ].slice(0, depth);

  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3">
      <ToneBreadcrumb items={trail} />
      {depth < 3 ? (
        <ToneButton size="sm" variant="outline" onClick={() => setDepth(3)}>
          {isZh ? "恢复路径" : "Restore"}
        </ToneButton>
      ) : (
        <ToneBadge tone="neutral">v12.0</ToneBadge>
      )}
    </div>
  );
}

function AppShellDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [nav, setNav] = React.useState<"overview" | "deploys" | "settings">("overview");
  const navItems = [
    { id: "overview" as const, zh: "总览", en: "Overview" },
    { id: "deploys" as const, zh: "部署", en: "Deployments" },
    { id: "settings" as const, zh: "设置", en: "Settings" },
  ];

  return (
    <div className="h-64 w-full overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
      <ToneAppShell
        locale={locale}
        contained
        sidebarWidth={172}
        sidebarHeader={<span className="text-xs font-semibold">Tone Studio</span>}
        sidebar={
          <div className="space-y-1 p-2 text-xs">
            {navItems.map((item) => {
              const active = nav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setNav(item.id)}
                  className={[
                    "tone-focus flex w-full cursor-pointer items-center rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left transition-colors",
                    active
                      ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? item.zh : item.en}
                </button>
              );
            })}
          </div>
        }
        header={
          <div className="flex w-full items-center justify-between text-xs">
            <span className="font-medium text-[var(--tone-ink)]">
              {isZh
                ? navItems.find((i) => i.id === nav)?.zh
                : navItems.find((i) => i.id === nav)?.en}
            </span>
            <ToneBadge tone="success" dot>
              Online
            </ToneBadge>
          </div>
        }
      >
        {nav === "overview" ? (
          <div className="grid grid-cols-2 gap-3 p-4 text-xs">
            <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
              <div className="text-[var(--tone-ink-faint)]">Requests</div>
              <div className="tone-tabular mt-1 text-base font-semibold">128.4k</div>
            </div>
            <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
              <div className="text-[var(--tone-ink-faint)]">P95 Latency</div>
              <div className="tone-tabular mt-1 text-base font-semibold">24 ms</div>
            </div>
          </div>
        ) : nav === "deploys" ? (
          <div className="space-y-2 p-4 font-mono text-xs">
            <div className="flex justify-between rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2">
              <span>v12.0.4 · main</span>
              <span className="text-[var(--tone-success-ink)]">live</span>
            </div>
            <div className="flex justify-between rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2">
              <span>v12.0.3 · canary</span>
              <span className="text-[var(--tone-ink-muted)]">2h ago</span>
            </div>
          </div>
        ) : (
          <div className="p-4">
            <ToneSwitch defaultChecked label={isZh ? "开启边缘缓存同步" : "Enable edge cache"} />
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
  const [step, setStep] = React.useState(1);
  return (
    <div className="w-full max-w-lg space-y-4">
      <ToneStepper
        currentIndex={step}
        onStepClick={setStep}
        steps={[
          { id: "source", label: locale === "zh" ? "选择仓库" : "Repository", meta: "GitHub" },
          { id: "build", label: locale === "zh" ? "构建配置" : "Build", meta: "Vite 8" },
          { id: "deploy", label: locale === "zh" ? "部署上线" : "Deploy", meta: "Workers" },
        ]}
      />
      <div className="flex justify-center gap-2">
        <ToneButton
          variant="outline"
          size="sm"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          {locale === "zh" ? "上一步" : "Previous"}
        </ToneButton>
        <ToneButton
          size="sm"
          disabled={step === 2}
          onClick={() => setStep((s) => Math.min(2, s + 1))}
        >
          {locale === "zh" ? "下一步" : "Next"}
        </ToneButton>
      </div>
    </div>
  );
}

function TreeViewDemo() {
  const [selected, setSelected] = React.useState("button");
  return (
    <div className="w-full max-w-xs space-y-2">
      <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
        <ToneTreeView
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
      <div className="text-center font-mono text-[11px] text-[var(--tone-ink-muted)]">
        selected: {selected}
      </div>
    </div>
  );
}

function SidebarNavDemo({ locale }: { locale: Locale }) {
  const [active, setActive] = React.useState("inbox");
  return (
    <div className="w-full max-w-[230px] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
      <ToneSidebarNav
        activeId={active}
        onSelect={setActive}
        groups={[
          {
            label: locale === "zh" ? "工作区" : "Workspace",
            items: [
              {
                id: "inbox",
                label: locale === "zh" ? "收件箱" : "Inbox",
                icon: <Inbox className="h-3.5 w-3.5" />,
                badge: 4,
              },
              {
                id: "projects",
                label: locale === "zh" ? "项目" : "Projects",
                icon: <LayoutGrid className="h-3.5 w-3.5" />,
              },
              {
                id: "team",
                label: locale === "zh" ? "成员" : "Members",
                icon: <Users className="h-3.5 w-3.5" />,
              },
              {
                id: "settings",
                label: locale === "zh" ? "设置" : "Settings",
                icon: <Settings className="h-3.5 w-3.5" />,
              },
            ],
          },
        ]}
      />
    </div>
  );
}

function PageHeaderDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [deploys, setDeploys] = React.useState(14);
  return (
    <div className="w-full rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 py-4">
      <TonePageHeader
        title={isZh ? "部署记录" : "Deployments"}
        status={
          <ToneBadge tone="success" dot>
            {isZh ? "运行正常" : "Healthy"}
          </ToneBadge>
        }
        meta={isZh ? `共 ${deploys} 次发布 · 最近 2 分钟前` : `${deploys} deploys · 2m ago`}
        actions={
          <div className="flex gap-2">
            <ToneButton size="sm" onClick={() => setDeploys((n) => n + 1)}>
              {isZh ? "新建部署" : "New deploy"}
            </ToneButton>
          </div>
        }
      />
    </div>
  );
}

function SettingsSectionDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [autoSave, setAutoSave] = React.useState(true);
  const [saved, setSaved] = React.useState(false);

  return (
    <div className="w-full max-w-lg">
      <ToneSettingsSection
        title={isZh ? "自动保存" : "Auto-save"}
        hint={isZh ? "编辑后延迟 600ms 同步草稿" : "Sync drafts 600ms after idle"}
        status={
          <ToneBadge tone={autoSave ? "success" : "neutral"}>
            {autoSave ? (isZh ? "已启用" : "Active") : isZh ? "已关闭" : "Off"}
          </ToneBadge>
        }
        footer={
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-xs text-[var(--tone-success-ink)]">
              {saved ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{isZh ? "已保存" : "Saved"}</span>
                </>
              ) : null}
            </span>
            <ToneButton
              size="sm"
              variant="outline"
              onClick={() => {
                setSaved(true);
                window.setTimeout(() => setSaved(false), 1500);
              }}
            >
              {isZh ? "保存更改" : "Save changes"}
            </ToneButton>
          </div>
        }
      >
        <ToneSwitch
          checked={autoSave}
          onCheckedChange={setAutoSave}
          label={isZh ? "开启云端自动保存" : "Enable cloud auto-save"}
        />
      </ToneSettingsSection>
    </div>
  );
}

function TocDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState("toc-demo-overview");
  const [variant, setVariant] = React.useState<ToneTocVariant>("rail");

  const sections: ReadonlyArray<ToneTocItem & { summary: string }> = [
    {
      id: "toc-demo-overview",
      title: isZh ? "架构总览" : "Overview",
      depth: 0,
      summary: isZh
        ? "L0 令牌、L1 原子原语、L2 套件与 L3 区块组成四层单向依赖架构。"
        : "L0 tokens, L1 primitives, L2 patterns, and L3 blocks form a strict one-way dependency graph.",
    },
    {
      id: "toc-demo-tokens",
      title: isZh ? "浮层玻璃材质令牌" : "Overlay Glass Tokens",
      depth: 1,
      summary: isZh
        ? "基底、容器、透镜、浮空四级液态玻璃与空间光场令牌在亮/暗双极自动协同。"
        : "Substrate, vessel, lens, and floating Liquid Glass tokens adapt cleanly across light and dark modes.",
    },
    {
      id: "toc-demo-glass",
      title: isZh ? "精工浮层玻璃" : "Refined Overlay Glass",
      depth: 1,
      badge: "v12",
      summary: isZh
        ? "全系统组件默认启用纯 CSS 精工浮层玻璃，支持无障碍实色一键降级。"
        : "Unified pure CSS overlay glass enabled by default with solid a11y fallback.",
    },
    {
      id: "toc-demo-a11y",
      title: isZh ? "键盘与无障碍" : "Accessibility",
      depth: 0,
      summary: isZh
        ? "内置 aria-current 激活态、平滑定位与移动端底部目录抽屉回退。"
        : "Provides aria-current tracking, smooth scroll offsets, and a mobile sheet outline fallback.",
    },
  ];

  const current = sections.find((s) => s.id === activeId) ?? sections[0]!;

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(["rail", "floating"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs font-medium transition-colors",
                variant === v
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {v}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">#{activeId}</span>
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 sm:grid-cols-[1fr_196px]">
        <div className="flex flex-col rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-4">
          <div className="space-y-1.5">
            <div className="font-mono text-[10px] text-[var(--tone-ink-faint)] uppercase">
              {isZh ? "当前锚点章节" : "Active section"}
            </div>
            <div className="text-sm font-semibold text-[var(--tone-ink)]">{current.title}</div>
            <p className="text-xs leading-relaxed text-[var(--tone-ink-secondary)]">
              {current.summary}
            </p>
          </div>
        </div>

        <ToneToc
          items={sections}
          activeId={activeId}
          onActiveChange={setActiveId}
          variant={variant}
          mobileTrigger={false}
          locale={locale}
        />
      </div>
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
        name: "variant",
        type: '"underline" | "pill" | "segmented"',
        defaultValue: '"underline"',
        descriptionZh: "外观变体。",
        descriptionEn: "Visual variant.",
      },
    ],
    renderDemo: (locale) => <TabsDemo locale={locale} />,
    renderThumbnail: () => (
      <ToneTabs
        defaultValue="overview"
        items={[
          { value: "overview", label: "Overview" },
          { value: "tokens", label: "Tokens" },
        ]}
      />
    ),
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
        name: "surface",
        type: '"glass" | "solid"',
        defaultValue: '"glass"',
        descriptionZh: "液态玻璃透镜（默认）或无障碍实色底盘。",
        descriptionEn: "Liquid Glass optical lens (default) or accessible solid surface.",
      },
    ],
    renderDemo: (locale) => <SegmentedControlDemo locale={locale} />,
    renderThumbnail: () => (
      <ToneSegmentedControl
        size="sm"
        value="board"
        onChange={() => {}}
        options={[
          { value: "list", label: "List" },
          { value: "board", label: "Board" },
          { value: "grid", label: "Grid" },
        ]}
      />
    ),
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
            { title: "Tokens", description: "Color, type & spacing" },
            { title: "Components", description: "Base UI primitives" },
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
    renderThumbnail: () => (
      <div className="inline-flex items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[11px]">
        <span className="font-medium text-[var(--tone-ink)]">System ▾</span>
        <span className="text-[var(--tone-ink-muted)]">Resources ▾</span>
        <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">v2.0</span>
      </div>
    ),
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
    renderThumbnail: () => (
      <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1 text-[11px]">
        <span className="rounded bg-[var(--tone-bg-hover)] px-2 py-0.5 font-medium text-[var(--tone-ink)]">
          File
        </span>
        <span className="px-2 py-0.5 text-[var(--tone-ink-muted)]">Edit</span>
        <span className="px-2 py-0.5 text-[var(--tone-ink-muted)]">View</span>
      </div>
    ),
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
    renderThumbnail: () => (
      <ToneBreadcrumb items={[{ label: "Docs" }, { label: "UI" }, { label: "Button" }]} />
    ),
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
    renderThumbnail: () => (
      <div className="flex items-center gap-1 font-mono text-[11px]">
        <span className="rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[var(--tone-ink-muted)]">
          1
        </span>
        <span className="rounded bg-[var(--tone-primary)] px-2 py-0.5 text-[var(--tone-ink-on-primary)]">
          2
        </span>
        <span className="rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[var(--tone-ink-muted)]">
          3
        </span>
        <span className="px-1 text-[var(--tone-ink-faint)]">…</span>
        <span className="rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[var(--tone-ink-muted)]">
          12
        </span>
      </div>
    ),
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
    renderDemo: (locale) => (
      <div className="w-full max-w-md">
        <ToneAccordion
          defaultValue={["tokens"]}
          items={[
            {
              id: "tokens",
              title: locale === "zh" ? "支持深色模式吗？" : "Does it support dark mode?",
              meta: locale === "zh" ? "主题" : "Theme",
              content:
                locale === "zh"
                  ? "支持浅色与深色两套配色，也可按需替换强调色和圆角风格。"
                  : "Yes. Both light and dark themes are built in, and accents can be customized.",
            },
            {
              id: "base-ui",
              title: locale === "zh" ? "支持键盘操作吗？" : "Is it keyboard accessible?",
              meta: locale === "zh" ? "交互" : "Keys",
              content:
                locale === "zh"
                  ? "常用表单、菜单和弹窗均内置键盘导航与焦点高亮，开箱即用。"
                  : "Forms, menus, and dialogs include keyboard navigation and focus rings out of the box.",
            },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 divide-y divide-[var(--tone-border)] rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[10px]">
        <div className="flex items-center justify-between px-2.5 py-1.5 font-medium text-[var(--tone-ink)]">
          <span>Dark mode</span>
          <ChevronDown className="h-3 w-3" />
        </div>
        <div className="flex items-center justify-between px-2.5 py-1.5 text-[var(--tone-ink-muted)]">
          <span>Keyboard support</span>
          <ChevronDown className="h-3 w-3 -rotate-90" />
        </div>
      </div>
    ),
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
      <div className="font-mono text-xs">vite build finished in 1.4s</div>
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
    renderDemo: (locale) => (
      <div className="w-full max-w-sm rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
        <ToneCollapsible
          defaultOpen
          trigger={
            <span className="text-xs font-medium text-[var(--tone-ink)]">
              {locale === "zh" ? "构建输出 (3 行)" : "Build output (3 lines)"}
            </span>
          }
        >
          <div className="mt-2 space-y-1 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-2.5 font-mono text-[11px] text-[var(--tone-ink-secondary)]">
            <div>✓ registry.json (86 items)</div>
            <div>✓ manifest.json (333 symbols)</div>
            <div>✓ done in 1.2s</div>
          </div>
        </ToneCollapsible>
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left">
        <div className="flex items-center justify-between text-[10px] font-medium text-[var(--tone-ink)]">
          <span>Build output</span>
          <ChevronDown className="h-3 w-3" />
        </div>
        <div className="mt-1.5 rounded bg-[var(--tone-bg-subtle)] px-2 py-1 font-mono text-[10px] text-[var(--tone-success-ink)]">
          ✓ 86 items built
        </div>
      </div>
    ),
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
    renderThumbnail: () => (
      <div className="flex items-center gap-2 font-mono text-[10px]">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
          ✓
        </span>
        <span className="h-0.5 w-6 bg-[var(--tone-primary)]" />
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--tone-border-strong)] font-semibold text-[var(--tone-ink)]">
          2
        </span>
        <span className="h-0.5 w-6 bg-[var(--tone-border)]" />
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--tone-border)] text-[var(--tone-ink-faint)]">
          3
        </span>
      </div>
    ),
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
          "自定义节点图标渲染器；未传时文件模式自动按文件名匹配 @react-symbols/icons 图标。",
        descriptionEn:
          "Custom icon renderer; defaults to auto-assigned @react-symbols/icons file icons in files mode.",
      },
    ],
    renderDemo: () => <TreeViewDemo />,
    renderThumbnail: () => (
      <div className="w-40 space-y-1 font-mono text-[10px] text-[var(--tone-ink-secondary)]">
        <div className="flex items-center gap-1.5 text-[var(--tone-ink)]">
          <Folder className="h-3 w-3" /> src/ui
        </div>
        <div className="flex items-center gap-1.5 rounded bg-[var(--tone-bg-hover)] pl-4 font-medium text-[var(--tone-ink)]">
          <FileIcon fileName="button.tsx" autoAssign className="h-3 w-3 shrink-0" /> button.tsx
        </div>
        <div className="flex items-center gap-1.5 pl-4 text-[var(--tone-ink-faint)]">
          <FileIcon fileName="tone-tokens.css" autoAssign className="h-3 w-3 shrink-0" />{" "}
          tone-tokens.css
        </div>
      </div>
    ),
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
    renderThumbnail: () => (
      <div className="w-40 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5 text-[10px]">
        <div className="flex items-center justify-between rounded bg-[var(--tone-primary)] px-2 py-1 text-[var(--tone-ink-on-primary)]">
          <span>Inbox</span>
          <span className="font-mono text-[10px] opacity-80">4</span>
        </div>
        <div className="px-2 py-0.5 text-[var(--tone-ink-muted)]">Projects</div>
        <div className="px-2 py-0.5 text-[var(--tone-ink-muted)]">Settings</div>
      </div>
    ),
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
      className="h-56 rounded-lg border"
      first={<div className="p-4 text-xs">Navigator</div>}
      second={<div className="p-4 text-xs">Editor</div>}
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
          <div className="flex h-full flex-col p-4 text-xs">
            <div className="font-medium text-[var(--tone-ink)]">
              {locale === "zh" ? "左侧面板" : "Left pane"}
            </div>
          </div>
        }
        second={
          <div className="flex h-full flex-col bg-[var(--tone-bg-subtle)]/40 p-4 text-xs">
            <div className="font-medium text-[var(--tone-ink)]">
              {locale === "zh" ? "主编辑区" : "Main canvas"}
            </div>
          </div>
        }
      />
    ),
    renderThumbnail: () => (
      <div className="flex h-20 w-48 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[10px]">
        <div className="flex w-16 items-center justify-center border-r-2 border-[var(--tone-accent)] bg-[var(--tone-bg-subtle)] font-mono text-[var(--tone-ink-muted)]">
          36%
        </div>
        <div className="flex flex-1 items-center justify-center font-mono text-[var(--tone-ink)]">
          64%
        </div>
      </div>
    ),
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
      sidebarHeader={<span className="text-xs font-semibold">Tone</span>}
      sidebar={<div className="text-xs">Nav items</div>}
      header={<div className="text-xs font-medium">Overview</div>}
    >
      <div className="p-4 text-xs">Main content</div>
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
    renderThumbnail: () => (
      <div className="flex h-24 w-48 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[10px]">
        <div className="w-12 space-y-1 border-r border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-1.5 font-medium text-[var(--tone-ink-muted)]">
          <div className="text-[var(--tone-ink)]">Tone</div>
          <div>Nav</div>
        </div>
        <div className="flex flex-1 flex-col">
          <div className="flex h-5 items-center justify-between border-b border-[var(--tone-border)] px-2 font-medium">
            <span>Overview</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-success)]" />
          </div>
          <div className="grid flex-1 grid-cols-2 gap-1 p-1.5 font-mono">
            <div className="rounded border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-1">
              128k
            </div>
            <div className="rounded border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-1">
              24ms
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    slug: "page-header",
    name: "Page Header",
    nameZh: "页头栏",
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
      title="Deployments"
      status={<ToneBadge tone="success" dot>Healthy</ToneBadge>}
      meta="Updated 2m ago"
      actions={<ToneButton size="sm">New deploy</ToneButton>}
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
    renderThumbnail: () => (
      <div className="flex w-44 items-center justify-between border-b border-[var(--tone-border)] pb-2 text-left">
        <div>
          <div className="text-[11px] font-semibold text-[var(--tone-ink)]">Deployments</div>
          <div className="text-[10px] text-[var(--tone-ink-muted)]">Updated 2m ago</div>
        </div>
        <ToneButton size="sm" variant="primary">
          Deploy
        </ToneButton>
      </div>
    ),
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
    <ToneSettingsSection title="Auto-save" hint="Sync drafts automatically">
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
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-semibold text-[var(--tone-ink)]">Auto-save</span>
          <ToneBadge tone="success">Active</ToneBadge>
        </div>
        <div className="mt-1.5 text-[10px] text-[var(--tone-ink-muted)]">
          Sync drafts after idle
        </div>
      </div>
    ),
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
      variant="rail"
      items={[
        { id: "overview", title: "Overview", depth: 0 },
        { id: "tokens", title: "Semantic Tokens", depth: 1 },
        { id: "glass", title: "Liquid Glass", depth: 1, badge: "v12" },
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
        name: "variant",
        type: '"rail" | "floating"',
        defaultValue: '"rail"',
        descriptionZh: "视觉容器样式：侧边细轨（rail）或液态玻璃浮卡（floating）。",
        descriptionEn: "Chrome style: side hairline rail or floating Liquid Glass card.",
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
          "Show sticky Liquid Glass mobile trigger and bottom sheet on small viewports.",
      },
    ],
    renderDemo: (locale) => <TocDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="w-40 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[10px]">
        <div className="mb-1 text-[10px] font-semibold tracking-wide text-[var(--tone-ink-faint)] uppercase">
          {locale === "zh" ? "本页目录" : "On this page"}
        </div>
        <div className="space-y-1 border-l border-[var(--tone-border)] pl-2">
          <div className="relative font-medium text-[var(--tone-ink)]">
            <span className="absolute top-0 bottom-0 -left-[9.5px] w-[2px] rounded-full bg-[var(--tone-primary)]" />
            {locale === "zh" ? "架构总览" : "Overview"}
          </div>
          <div className="pl-2 text-[var(--tone-ink-muted)]">
            {locale === "zh" ? "语义令牌" : "Tokens"}
          </div>
          <div className="pl-2 text-[var(--tone-ink-muted)]">
            {locale === "zh" ? "液态玻璃" : "Liquid Glass"}
          </div>
        </div>
      </div>
    ),
  },
];
