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
import { ChevronDown, FileCode2, Folder, Inbox, LayoutGrid, Settings, Users } from "lucide-react";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

function TabsDemo({ locale }: { locale: Locale }) {
  const [tab, setTab] = React.useState<"overview" | "tokens" | "api">("overview");
  return (
    <div className="w-full max-w-md space-y-4">
      <ToneTabs
        value={tab}
        onChange={setTab}
        variant="underline"
        items={[
          { value: "overview", label: locale === "zh" ? "概览" : "Overview" },
          { value: "tokens", label: "Tokens", badge: 12 },
          { value: "api", label: "API" },
        ]}
      />
      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 text-xs text-[var(--tone-ink-secondary)]">
        {tab === "overview"
          ? "Overview panel"
          : tab === "tokens"
            ? "12 semantic CSS variables"
            : "Typed component props"}
      </div>
    </div>
  );
}

function SegmentedControlDemo({ locale }: { locale: Locale }) {
  const [view, setView] = React.useState<"list" | "board" | "table">("board");
  return (
    <ToneSegmentedControl
      value={view}
      onChange={setView}
      options={[
        { value: "list", label: locale === "zh" ? "列表" : "List" },
        { value: "board", label: locale === "zh" ? "看板" : "Board" },
        { value: "table", label: locale === "zh" ? "表格" : "Table" },
      ]}
    />
  );
}

function PaginationDemo({ locale }: { locale: Locale }) {
  const [page, setPage] = React.useState(2);
  return (
    <TonePagination
      page={page}
      pageCount={8}
      totalItems={156}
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
    <div className="w-full max-w-xs rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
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

function SettingsSectionDemo({ locale }: { locale: Locale }) {
  const [autoSave, setAutoSave] = React.useState(true);
  return (
    <div className="w-full max-w-lg">
      <ToneSettingsSection
        title={locale === "zh" ? "自动保存" : "Auto-save"}
        hint={locale === "zh" ? "编辑后延迟 600ms 同步草稿" : "Sync drafts 600ms after idle"}
        status={<ToneBadge tone="success">{locale === "zh" ? "已启用" : "Active"}</ToneBadge>}
        footer={
          <div className="flex justify-end">
            <ToneButton size="sm" variant="outline">
              {locale === "zh" ? "保存更改" : "Save changes"}
            </ToneButton>
          </div>
        }
      >
        <ToneSwitch
          checked={autoSave}
          onCheckedChange={setAutoSave}
          label={locale === "zh" ? "开启云端自动保存" : "Enable cloud auto-save"}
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
      <div className="flex items-center gap-3 border-b border-[var(--tone-border)] pb-1.5 text-[11px]">
        <span className="border-b-2 border-[var(--tone-primary)] pb-1 font-medium text-[var(--tone-ink)]">
          Overview
        </span>
        <span className="pb-1 text-[var(--tone-ink-muted)]">Tokens</span>
        <span className="pb-1 text-[var(--tone-ink-muted)]">API</span>
      </div>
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
      <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5 text-[11px]">
        <span className="px-2.5 py-1 text-[var(--tone-ink-muted)]">List</span>
        <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2.5 py-1 font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
          Board
        </span>
        <span className="px-2.5 py-1 text-[var(--tone-ink-muted)]">Table</span>
      </div>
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
          links: [
            { title: "Tokens", description: "Color, type & spacing" },
            { title: "Components", description: "Base UI primitives" },
          ],
        },
        { id: "changelog", label: "Changelog", href: "#changelog" },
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
    ],
    renderDemo: (locale) => (
      <ToneNavigationMenu
        items={[
          {
            id: "system",
            label: locale === "zh" ? "设计系统" : "System",
            columns: 2,
            links: [
              {
                title: "Tokens",
                description: locale === "zh" ? "色彩、圆角与排版变量" : "Color, radius & type",
              },
              {
                title: "Components",
                description: locale === "zh" ? "可组合原语组件" : "Composable primitives",
              },
              { title: "Motion", description: locale === "zh" ? "弹簧动效曲线" : "Spring physics" },
              {
                title: "Icons",
                description: locale === "zh" ? "微动效矢量图标" : "Animated SVG icons",
              },
            ],
          },
          {
            id: "resources",
            label: locale === "zh" ? "资源" : "Resources",
            links: [
              { title: "Registry JSON", badge: "API", description: "/r/tone/registry.json" },
              { title: "llms.txt", description: "/llms.txt" },
            ],
          },
          { id: "releases", label: "v2.0", onSelect: () => {} },
        ]}
      />
    ),
    renderThumbnail: () => (
      <div className="inline-flex items-center gap-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[11px] text-[var(--tone-ink)]">
        <span>System ▾</span>
        <span className="text-[var(--tone-ink-muted)]">Docs</span>
        <span className="text-[var(--tone-ink-muted)]">v2.0</span>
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
    ],
    renderDemo: (locale) => (
      <ToneMenubar
        menus={[
          {
            id: "file",
            label: locale === "zh" ? "文件" : "File",
            items: [
              { id: "new", label: locale === "zh" ? "新建" : "New", shortcut: "⌘N" },
              { id: "save", label: locale === "zh" ? "保存" : "Save", shortcut: "⌘S" },
              { type: "separator" },
              { id: "export", label: locale === "zh" ? "导出 JSON" : "Export JSON" },
            ],
          },
          {
            id: "edit",
            label: locale === "zh" ? "编辑" : "Edit",
            items: [
              { id: "undo", label: locale === "zh" ? "撤销" : "Undo", shortcut: "⌘Z" },
              { id: "redo", label: locale === "zh" ? "重做" : "Redo", shortcut: "⇧⌘Z" },
            ],
          },
          {
            id: "view",
            label: locale === "zh" ? "视图" : "View",
            items: [
              {
                id: "sidebar",
                label: locale === "zh" ? "切换侧栏" : "Toggle Sidebar",
                shortcut: "⌘B",
              },
            ],
          },
        ]}
      />
    ),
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
        { label: "Workspace", href: "#" },
        { label: "Components", href: "#" },
        { label: "Button" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<{ label: string; href?: string }>",
        descriptionZh: "路径层级数组。",
        descriptionEn: "Breadcrumb trail items.",
      },
    ],
    renderDemo: (locale) => (
      <ToneBreadcrumb
        items={[
          { label: locale === "zh" ? "工作区" : "Workspace", onClick: () => {} },
          { label: locale === "zh" ? "组件库" : "Components", onClick: () => {} },
          { label: "Button" },
        ]}
      />
    ),
    renderThumbnail: () => (
      <div className="flex items-center gap-1.5 text-[11px] text-[var(--tone-ink-muted)]">
        <span>Docs</span>
        <span>/</span>
        <span>UI</span>
        <span>/</span>
        <span className="font-medium text-[var(--tone-ink)]">Button</span>
      </div>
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
  const [page, setPage] = React.useState(2);
  return <TonePagination page={page} pageCount={8} onPageChange={setPage} />;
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
      <div className="w-40 divide-y divide-[var(--tone-border)] rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[10px]">
        <div className="flex items-center justify-between px-2.5 py-1.5 font-medium text-[var(--tone-ink)]">
          <span>Tokens</span>
          <ChevronDown className="h-3 w-3" />
        </div>
        <div className="flex items-center justify-between px-2.5 py-1.5 text-[var(--tone-ink-muted)]">
          <span>Base UI</span>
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
      <div className="w-40 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
        <div className="flex items-center justify-between text-[10px] font-medium text-[var(--tone-ink)]">
          <span>Details</span>
          <ChevronDown className="h-3 w-3" />
        </div>
        <div className="mt-1.5 h-4 rounded bg-[var(--tone-bg-subtle)]" />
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
          1
        </span>
        <span className="h-px w-6 bg-[var(--tone-primary)]" />
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--tone-primary)] font-semibold text-[var(--tone-ink)]">
          2
        </span>
        <span className="h-px w-6 bg-[var(--tone-border)]" />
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
      <div className="w-36 space-y-1 font-mono text-[10px] text-[var(--tone-ink-secondary)]">
        <div className="flex items-center gap-1.5 text-[var(--tone-ink)]">
          <Folder className="h-3 w-3" /> src/
        </div>
        <div className="flex items-center gap-1.5 pl-4">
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
      <div className="w-36 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5 text-[10px]">
        <div className="rounded bg-[var(--tone-primary)] px-2 py-1 text-[var(--tone-ink-on-primary)]">
          Inbox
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
      <div className="flex h-16 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <div className="w-16 border-r border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-2" />
        <div className="flex-1 p-2" />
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
    renderDemo: (locale) => (
      <div className="h-64 w-full overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <ToneAppShell
          contained
          sidebarWidth={172}
          sidebarHeader={<span className="text-xs font-semibold">Tone Studio</span>}
          sidebar={
            <div className="space-y-1 p-2 text-xs">
              <div className="rounded bg-[var(--tone-primary)] px-2 py-1 text-[var(--tone-ink-on-primary)]">
                {locale === "zh" ? "总览" : "Overview"}
              </div>
              <div className="px-2 py-1 text-[var(--tone-ink-muted)]">
                {locale === "zh" ? "部署" : "Deployments"}
              </div>
              <div className="px-2 py-1 text-[var(--tone-ink-muted)]">
                {locale === "zh" ? "设置" : "Settings"}
              </div>
            </div>
          }
          header={
            <div className="flex w-full items-center justify-between text-xs">
              <span className="font-medium text-[var(--tone-ink)]">
                {locale === "zh" ? "总览" : "Overview"}
              </span>
              <ToneBadge tone="success" dot>
                Online
              </ToneBadge>
            </div>
          }
        >
          <div className="grid grid-cols-2 gap-3 p-4 text-xs">
            <div className="rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
              <div className="text-[var(--tone-ink-faint)]">Requests</div>
              <div className="tone-tabular mt-1 text-base font-semibold">128.4k</div>
            </div>
            <div className="rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
              <div className="text-[var(--tone-ink-faint)]">Latency</div>
              <div className="tone-tabular mt-1 text-base font-semibold">24 ms</div>
            </div>
          </div>
        </ToneAppShell>
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex h-20 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <div className="w-12 border-r border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]" />
        <div className="flex flex-1 flex-col">
          <div className="h-5 border-b border-[var(--tone-border)]" />
          <div className="flex-1 p-2">
            <div className="h-full rounded border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/50" />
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
    renderDemo: (locale) => (
      <div className="w-full rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 py-4">
        <TonePageHeader
          title={locale === "zh" ? "部署记录" : "Deployments"}
          status={
            <ToneBadge tone="success" dot>
              {locale === "zh" ? "运行正常" : "Healthy"}
            </ToneBadge>
          }
          meta={locale === "zh" ? "最近发布于 2 分钟前" : "Last deploy 2m ago"}
          actions={
            <div className="flex gap-2">
              <ToneButton variant="outline" size="sm">
                {locale === "zh" ? "日志" : "Logs"}
              </ToneButton>
              <ToneButton size="sm">{locale === "zh" ? "新建部署" : "Deploy"}</ToneButton>
            </div>
          }
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex w-44 items-center justify-between border-b border-[var(--tone-border)] pb-2">
        <div className="space-y-1">
          <div className="h-2.5 w-16 rounded-full bg-[var(--tone-ink)]/80" />
          <div className="h-1.5 w-10 rounded-full bg-[var(--tone-border-strong)]" />
        </div>
        <span className="h-5 w-12 rounded bg-[var(--tone-primary)]" />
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
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
        <div className="h-2 w-16 rounded-full bg-[var(--tone-ink)]/75" />
        <div className="mt-2 h-1.5 w-28 rounded-full bg-[var(--tone-border)]" />
        <div className="mt-3 flex justify-end border-t border-[var(--tone-border-subtle)] pt-1.5">
          <span className="h-4 w-10 rounded bg-[var(--tone-primary)]" />
        </div>
      </div>
    ),
  },
];
