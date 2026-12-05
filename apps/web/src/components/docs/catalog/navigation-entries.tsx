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
  ToneSegmentedControl,
  ToneSidebarNav,
  ToneStepper,
  ToneSwitch,
  ToneTabs,
  ToneTreeView,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import {
  Check,
  ChevronDown,
  FileCode2,
  Folder,
  Inbox,
  LayoutGrid,
  Settings,
  Users,
} from "lucide-react";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

function TabsDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"overview" | "tokens" | "api">("overview");
  const [variant, setVariant] = React.useState<"underline" | "pill">("underline");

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

function SegmentedControlDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [view, setView] = React.useState<"list" | "board" | "table">("board");
  const [glassScope, setGlassScope] = React.useState<"all" | "active" | "pinned">("all");
  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ToneSegmentedControl
          value={view}
          onChange={setView}
          options={[
            { value: "list", label: isZh ? "列表" : "List" },
            { value: "board", label: isZh ? "看板" : "Board" },
            { value: "table", label: isZh ? "表格" : "Table" },
          ]}
        />
        <ToneSegmentedControl
          surface="glass"
          size="sm"
          value={glassScope}
          onChange={setGlassScope}
          options={[
            { value: "all", label: isZh ? "全部" : "All" },
            { value: "active", label: isZh ? "活跃" : "Active" },
            { value: "pinned", label: isZh ? "置顶" : "Pinned" },
          ]}
        />
      </div>
      <div className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3 text-xs">
        <span className="text-[var(--tone-ink-muted)]">
          {isZh ? "当前工作区视图" : "Active workspace view"}
        </span>
        <span className="font-mono font-medium text-[var(--tone-ink)]">
          {view} · {glassScope}
        </span>
      </div>
    </div>
  );
}

function NavigationMenuDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [activeTarget, setActiveTarget] = React.useState("Tokens");

  return (
    <div className="w-full max-w-lg rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-4 py-2.5">
        <span className="text-xs font-semibold text-[var(--tone-ink)]">Tone</span>
        <ToneNavigationMenu
          items={[
            {
              id: "system",
              label: isZh ? "设计系统" : "System",
              columns: 2,
              links: [
                {
                  title: "Liquid Glass",
                  badge: "v12",
                  description: isZh ? "Snell 折射与 3 通道色散" : "Snell refraction & RGB split",
                  onSelect: () => setActiveTarget("Liquid Glass"),
                },
                {
                  title: "Tokens",
                  description: isZh ? "双极色彩、圆角与排版变量" : "Bipolar color, radius & type",
                  onSelect: () => setActiveTarget("Tokens"),
                },
                {
                  title: "Motion",
                  description: isZh ? "标定弹簧曲线与液滴物理" : "Calibrated spring physics",
                  onSelect: () => setActiveTarget("Motion"),
                },
                {
                  title: "Icons",
                  description: isZh ? "24 款微动效矢量图标" : "24 animated vector icons",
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
    <div className="w-full max-w-md overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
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
    { label: isZh ? "组件库" : "Components", onClick: () => setDepth(2) },
    { label: "Button" },
  ].slice(0, depth);

  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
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

export const NAVIGATION_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "tabs",
    name: "Tabs",
    nameZh: "选项卡",
    exportName: "ToneTabs",
    category: "navigation",
    registryItem: "tabs",
    keywords: ["tab", "panel", "navigation", "选项卡", "标签页"],
    code: `import { ToneTabs } from "@/components/ui/tabs";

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
    code: `import { ToneSegmentedControl } from "@/components/ui/segmented-control";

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
        type: '"solid" | "glass"',
        defaultValue: '"solid"',
        descriptionZh: "滑块底盘材质。",
        descriptionEn: "Control surface style.",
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
      <div className="inline-flex items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[11px] shadow-[var(--tone-shadow-xs)]">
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
    code: `import { TonePagination } from "@/components/ui/pagination";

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
              title: locale === "zh" ? "设计变量" : "Design Tokens",
              meta: "CSS",
              content:
                locale === "zh"
                  ? "亮暗双极与强调色通过 --tone-* 语义变量实时响应。"
                  : "Polarity and accent adapt via --tone-* CSS custom properties.",
            },
            {
              id: "base-ui",
              title: "Base UI",
              meta: "A11y",
              content:
                locale === "zh"
                  ? "键盘导航、焦点管理与 ARIA 属性由 @base-ui/react 原生处理。"
                  : "Keyboard navigation, focus management, and ARIA powered by Base UI.",
            },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 divide-y divide-[var(--tone-border)] rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[10px]">
        <div className="flex items-center justify-between px-2.5 py-1.5 font-medium text-[var(--tone-ink)]">
          <span>Design Tokens</span>
          <ChevronDown className="h-3 w-3" />
        </div>
        <div className="flex items-center justify-between px-2.5 py-1.5 text-[var(--tone-ink-muted)]">
          <span>Base UI A11y</span>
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
        <div className="mt-1.5 rounded bg-[var(--tone-bg-subtle)] px-2 py-1 font-mono text-[9px] text-[var(--tone-success-ink)]">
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
        <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--tone-accent)] font-semibold text-[var(--tone-accent-ink)]">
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
    ],
    renderDemo: () => <TreeViewDemo />,
    renderThumbnail: () => (
      <div className="w-40 space-y-1 font-mono text-[10px] text-[var(--tone-ink-secondary)]">
        <div className="flex items-center gap-1.5 text-[var(--tone-ink)]">
          <Folder className="h-3 w-3" /> src/ui
        </div>
        <div className="flex items-center gap-1.5 rounded bg-[var(--tone-bg-hover)] pl-4 font-medium text-[var(--tone-ink)]">
          <FileCode2 className="h-3 w-3" /> button.tsx
        </div>
        <div className="flex items-center gap-1.5 pl-4 text-[var(--tone-ink-faint)]">
          <FileCode2 className="h-3 w-3" /> dialog.tsx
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
    registryItem: "primitives",
    keywords: ["sidebar", "menu", "workspace", "nav", "侧边栏"],
    code: `import { ToneSidebarNav } from "@/components/tone/primitives";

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
          <span className="font-mono text-[9px] opacity-80">4</span>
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
    registryItem: "extensions",
    keywords: ["resizable", "panels", "layout", "splitter", "分栏", "拖拽面板"],
    wideStage: true,
    code: `import { ToneSplitPane } from "@/components/tone/extensions";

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
        defaultRatio={0.36}
        className="h-52 w-full rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
        first={
          <div className="flex h-full flex-col justify-between p-4 text-xs">
            <div className="font-medium text-[var(--tone-ink)]">
              {locale === "zh" ? "左侧面板" : "Left pane"}
            </div>
            <div className="text-[var(--tone-ink-faint)]">
              {locale === "zh" ? "拖动中缝调整比例" : "Drag divider to resize"}
            </div>
          </div>
        }
        second={
          <div className="flex h-full flex-col justify-between bg-[var(--tone-bg-subtle)]/40 p-4 text-xs">
            <div className="font-medium text-[var(--tone-ink)]">
              {locale === "zh" ? "主编辑区" : "Main canvas"}
            </div>
            <div className="font-mono text-[11px] text-[var(--tone-ink-muted)]">min-w-0</div>
          </div>
        }
      />
    ),
    renderThumbnail: () => (
      <div className="flex h-16 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[9px]">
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
    registryItem: "extensions",
    keywords: ["layout", "workspace", "frame", "sidebar", "应用外壳", "框架"],
    wideStage: true,
    code: `import { ToneAppShell } from "@/components/tone/extensions";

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
      <div className="flex h-20 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[8px]">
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
    registryItem: "extensions",
    keywords: ["header", "title", "actions", "breadcrumb", "页头"],
    wideStage: true,
    code: `import { TonePageHeader } from "@/components/tone/extensions";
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
          <div className="text-[9px] text-[var(--tone-ink-muted)]">Updated 2m ago</div>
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
    registryItem: "extensions",
    keywords: ["preferences", "config", "form", "panel", "设置卡片"],
    code: `import { ToneSettingsSection } from "@/components/tone/extensions";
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
        <div className="mt-1.5 text-[9px] text-[var(--tone-ink-muted)]">Sync drafts after idle</div>
      </div>
    ),
  },
];
