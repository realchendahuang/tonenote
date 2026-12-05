import { ToneShortcutProvider, ToneShortcutSheet } from "@registry/systems/brands/tone/extensions";
import {
  ToneBadge,
  ToneButton,
  ToneCommandDialog,
  ToneConfirmDialog,
  ToneContextMenu,
  ToneDialog,
  ToneDrawer,
  ToneDropdownMenu,
  ToneHoverCard,
  ToneInput,
  ToneKbd,
  TonePopover,
  ToneSheet,
  ToneTooltip,
  ToneTooltipProvider,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import { Copy, Download, Keyboard, MoreHorizontal, Search, Settings, Trash2 } from "lucide-react";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

function DialogDemo({ locale }: { locale: Locale }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton onClick={() => setOpen(true)}>
        {locale === "zh" ? "打开对话框" : "Open dialog"}
      </ToneButton>
      <ToneDialog
        open={open}
        onClose={() => setOpen(false)}
        title={locale === "zh" ? "重命名工作区" : "Rename workspace"}
        footer={
          <div className="flex justify-end gap-2">
            <ToneButton variant="outline" size="sm" onClick={() => setOpen(false)}>
              {locale === "zh" ? "取消" : "Cancel"}
            </ToneButton>
            <ToneButton size="sm" onClick={() => setOpen(false)}>
              {locale === "zh" ? "保存" : "Save"}
            </ToneButton>
          </div>
        }
      >
        <ToneInput defaultValue="tonenote-web" />
      </ToneDialog>
    </>
  );
}

function ConfirmDialogDemo({ locale }: { locale: Locale }) {
  const [open, setOpen] = React.useState(false);
  const [status, setStatus] = React.useState("");
  return (
    <div className="flex flex-col items-center gap-2">
      <ToneButton variant="destructive" onClick={() => setOpen(true)}>
        {locale === "zh" ? "删除令牌" : "Revoke token"}
      </ToneButton>
      {status ? <span className="text-xs text-[var(--tone-ink-muted)]">{status}</span> : null}
      <ToneConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => {
          setStatus(locale === "zh" ? "已确认吊销" : "Token revoked");
          setOpen(false);
        }}
        destructive
        title={locale === "zh" ? "确认吊销访问令牌？" : "Revoke access token?"}
        message={
          locale === "zh"
            ? "吊销后正在使用该密钥的请求将立即失效。"
            : "Active clients using this key will immediately lose access."
        }
        locale={locale}
      />
    </div>
  );
}

function SheetDemo({ locale }: { locale: Locale }) {
  const [open, setOpen] = React.useState(false);
  const [side, setSide] = React.useState<"right" | "bottom">("right");
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <ToneButton
          variant="outline"
          onClick={() => {
            setSide("right");
            setOpen(true);
          }}
        >
          {locale === "zh" ? "右侧抽屉" : "Right sheet"}
        </ToneButton>
        <ToneButton
          variant="outline"
          onClick={() => {
            setSide("bottom");
            setOpen(true);
          }}
        >
          {locale === "zh" ? "底部抽屉" : "Bottom sheet"}
        </ToneButton>
      </div>
      <ToneSheet
        open={open}
        onClose={() => setOpen(false)}
        side={side}
        title={locale === "zh" ? "部署配置" : "Deployment settings"}
        locale={locale}
        footer={
          <div className="flex justify-end gap-2">
            <ToneButton variant="outline" size="sm" onClick={() => setOpen(false)}>
              {locale === "zh" ? "关闭" : "Close"}
            </ToneButton>
          </div>
        }
      >
        <div className="space-y-3 text-sm text-[var(--tone-ink-secondary)]">
          <div className="flex justify-between">
            <span>Region</span>
            <span className="font-mono text-[var(--tone-ink)]">ap-northeast-1</span>
          </div>
          <div className="flex justify-between">
            <span>Runtime</span>
            <span className="font-mono text-[var(--tone-ink)]">Cloudflare Workers</span>
          </div>
        </div>
      </ToneSheet>
    </>
  );
}

function DrawerDemo({ locale }: { locale: Locale }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="outline" onClick={() => setOpen(true)}>
        {locale === "zh" ? "打开滑出面板" : "Open drawer"}
      </ToneButton>
      <ToneDrawer
        open={open}
        onClose={() => setOpen(false)}
        title={locale === "zh" ? "环境变量" : "Environment variables"}
        description={locale === "zh" ? "仅在构建时注入" : "Injected at build time"}
        locale={locale}
        footer={
          <div className="flex justify-end">
            <ToneButton size="sm" onClick={() => setOpen(false)}>
              {locale === "zh" ? "完成" : "Done"}
            </ToneButton>
          </div>
        }
      >
        <div className="space-y-2.5 font-mono text-xs">
          <div className="flex items-center justify-between rounded border border-[var(--tone-border)] px-3 py-2">
            <span>NODE_ENV</span>
            <span className="text-[var(--tone-ink-muted)]">production</span>
          </div>
          <div className="flex items-center justify-between rounded border border-[var(--tone-border)] px-3 py-2">
            <span>TONE_REGISTRY</span>
            <span className="text-[var(--tone-ink-muted)]">/r/tone</span>
          </div>
        </div>
      </ToneDrawer>
    </>
  );
}

function CommandDialogDemo({ locale }: { locale: Locale }) {
  const [open, setOpen] = React.useState(false);
  const [picked, setPicked] = React.useState("");
  return (
    <div className="flex flex-col items-center gap-2">
      <ToneButton variant="outline" onClick={() => setOpen(true)}>
        <Search className="h-3.5 w-3.5" />
        <span>{locale === "zh" ? "打开命令面板" : "Open command"}</span>
        <ToneKbd>⌘K</ToneKbd>
      </ToneButton>
      {picked ? <span className="text-xs text-[var(--tone-ink-muted)]">{picked}</span> : null}
      <ToneCommandDialog
        open={open}
        onClose={() => setOpen(false)}
        locale={locale}
        items={[
          {
            id: "new-doc",
            group: locale === "zh" ? "操作" : "Actions",
            label: locale === "zh" ? "新建文档" : "New document",
            shortcut: "⌘N",
            onSelect: () => setPicked("New document"),
          },
          {
            id: "deploy",
            group: locale === "zh" ? "操作" : "Actions",
            label: locale === "zh" ? "部署预览环境" : "Deploy preview",
            shortcut: "⌘⇧D",
            onSelect: () => setPicked("Deploy preview"),
          },
          {
            id: "tokens",
            group: locale === "zh" ? "导航" : "Navigation",
            label: "Design Tokens",
            onSelect: () => setPicked("Design Tokens"),
          },
        ]}
      />
    </div>
  );
}

function ShortcutSheetDemo({ locale }: { locale: Locale }) {
  const [open, setOpen] = React.useState(false);
  return (
    <ToneShortcutProvider enableDefaultSheetShortcut={false}>
      <ToneButton variant="outline" onClick={() => setOpen(true)}>
        <Keyboard className="h-3.5 w-3.5" />
        <span>{locale === "zh" ? "查看快捷键表" : "Open shortcuts"}</span>
      </ToneButton>
      <ToneShortcutSheet
        open={open}
        onClose={() => setOpen(false)}
        locale={locale}
        extraShortcuts={[
          {
            id: "s1",
            keys: "mod+k",
            label: locale === "zh" ? "全局检索" : "Quick search",
            group: "Navigation",
          },
          {
            id: "s2",
            keys: "mod+b",
            label: locale === "zh" ? "折叠侧边栏" : "Toggle sidebar",
            group: "Layout",
          },
          {
            id: "s3",
            keys: "g c",
            label: locale === "zh" ? "跳转组件库" : "Go to components",
            group: "Navigation",
          },
        ]}
      />
    </ToneShortcutProvider>
  );
}

export const OVERLAY_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "dialog",
    name: "Dialog",
    nameZh: "对话框",
    exportName: "ToneDialog",
    category: "overlay",
    registryItem: "dialog",
    keywords: ["modal", "popup", "window", "对话框", "弹窗"],
    code: `import { ToneDialog } from "@/components/ui/dialog";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton onClick={() => setOpen(true)}>Open dialog</ToneButton>
      <ToneDialog open={open} onClose={() => setOpen(false)} title="Rename workspace">
        Content
      </ToneDialog>
    </>
  );
}`,
    props: [
      { name: "open", type: "boolean", descriptionZh: "控制显隐。", descriptionEn: "Open state." },
      {
        name: "onClose",
        type: "() => void",
        descriptionZh: "关闭回调。",
        descriptionEn: "Close callback.",
      },
      {
        name: "title",
        type: "string",
        descriptionZh: "对话框标题。",
        descriptionEn: "Dialog title.",
      },
    ],
    renderDemo: (locale) => <DialogDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-40 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-sm)]">
        <div className="h-2 w-16 rounded-full bg-[var(--tone-ink)]/75" />
        <div className="mt-2 h-1.5 w-full rounded-full bg-[var(--tone-border)]" />
        <div className="mt-3 flex justify-end gap-1">
          <span className="h-4 w-9 rounded bg-[var(--tone-bg-subtle)]" />
          <span className="h-4 w-9 rounded bg-[var(--tone-primary)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "confirm-dialog",
    name: "Confirm Dialog",
    nameZh: "确认对话框",
    exportName: "ToneConfirmDialog",
    category: "overlay",
    registryItem: "confirm-dialog",
    keywords: ["alertdialog", "delete", "destructive", "confirm", "确认弹窗", "删除确认"],
    code: `import { ToneConfirmDialog } from "@/components/ui/confirm-dialog";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <ToneConfirmDialog
      open={open}
      onClose={() => setOpen(false)}
      onConfirm={() => setOpen(false)}
      destructive
      title="Revoke access token?"
    />
  );
}`,
    props: [
      {
        name: "destructive",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用危险红确认样式。",
        descriptionEn: "Destructive emphasis.",
      },
      {
        name: "onConfirm",
        type: "() => void",
        descriptionZh: "确认回调。",
        descriptionEn: "Confirm handler.",
      },
    ],
    renderDemo: (locale) => <ConfirmDialogDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-40 rounded-[var(--tone-radius-lg)] border border-[var(--tone-danger)]/35 bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
        <div className="h-2 w-20 rounded-full bg-[var(--tone-ink)]/75" />
        <div className="mt-3 flex justify-end gap-1">
          <span className="h-4 w-9 rounded border border-[var(--tone-border)]" />
          <span className="h-4 w-10 rounded bg-[var(--tone-danger)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "sheet",
    name: "Sheet",
    nameZh: "抽屉面板",
    exportName: "ToneSheet",
    category: "overlay",
    registryItem: "sheet",
    keywords: ["drawer", "bottom", "side", "snap", "panel", "抽屉", "侧边面板"],
    code: `import { ToneSheet } from "@/components/ui/sheet";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <ToneSheet open={open} onClose={() => setOpen(false)} side="right" title="Settings">
      Panel content
    </ToneSheet>
  );
}`,
    props: [
      {
        name: "side",
        type: '"right" | "left" | "bottom" | "top"',
        defaultValue: '"right"',
        descriptionZh: "抽屉滑出方向。",
        descriptionEn: "Edge from which sheet enters.",
      },
      {
        name: "snapPoints",
        type: "ReadonlyArray<number>",
        descriptionZh: "底部抽屉吸附高度节点。",
        descriptionEn: "Bottom sheet snap heights.",
      },
    ],
    renderDemo: (locale) => <SheetDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative h-20 w-40 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
        <div className="absolute inset-y-0 right-0 w-16 border-l border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-sm)]">
          <div className="h-1.5 w-8 rounded-full bg-[var(--tone-ink)]/70" />
          <div className="mt-2 h-1.5 w-full rounded-full bg-[var(--tone-border)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "drawer",
    name: "Drawer",
    nameZh: "侧滑抽屉",
    exportName: "ToneDrawer",
    category: "overlay",
    registryItem: "drawer",
    keywords: ["slideover", "panel", "aside", "侧滑", "面板"],
    code: `import { ToneDrawer } from "@/components/ui/drawer";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <ToneDrawer open={open} onClose={() => setOpen(false)} title="Environment">
      Drawer body
    </ToneDrawer>
  );
}`,
    props: [
      {
        name: "title",
        type: "string",
        descriptionZh: "抽屉标题。",
        descriptionEn: "Drawer heading.",
      },
      {
        name: "description",
        type: "string",
        descriptionZh: "副标题。",
        descriptionEn: "Optional description.",
      },
    ],
    renderDemo: (locale) => <DrawerDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative h-20 w-40 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
        <div className="absolute inset-x-0 bottom-0 h-11 rounded-t-[var(--tone-radius-md)] border-t border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2">
          <div className="mx-auto mb-1.5 h-1 w-7 rounded-full bg-[var(--tone-border-strong)]" />
          <div className="h-1.5 w-16 rounded-full bg-[var(--tone-ink)]/65" />
        </div>
      </div>
    ),
  },
  {
    slug: "popover",
    name: "Popover",
    nameZh: "气泡卡片",
    exportName: "TonePopover",
    category: "overlay",
    registryItem: "popover",
    keywords: ["floating", "panel", "overlay", "气泡", "浮层"],
    code: `import { TonePopover } from "@/components/ui/popover";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <TonePopover trigger={<ToneButton variant="outline">Open</ToneButton>}>
      Popover content
    </TonePopover>
  );
}`,
    props: [
      {
        name: "trigger",
        type: "React.ReactNode",
        descriptionZh: "触发元素。",
        descriptionEn: "Trigger element.",
      },
      {
        name: "side",
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"bottom"',
        descriptionZh: "弹出方向。",
        descriptionEn: "Preferred side.",
      },
    ],
    renderDemo: (locale) => (
      <TonePopover
        trigger={
          <ToneButton variant="outline">{locale === "zh" ? "打开浮层" : "Open popover"}</ToneButton>
        }
      >
        <div className="w-56 space-y-2 p-1 text-xs">
          <div className="font-medium text-[var(--tone-ink)]">
            {locale === "zh" ? "构建信息" : "Build metadata"}
          </div>
          <div className="flex justify-between text-[var(--tone-ink-muted)]">
            <span>Branch</span>
            <span className="font-mono text-[var(--tone-ink)]">main</span>
          </div>
          <div className="flex justify-between text-[var(--tone-ink-muted)]">
            <span>Commit</span>
            <span className="font-mono text-[var(--tone-ink)]">dd0afc4</span>
          </div>
        </div>
      </TonePopover>
    ),
    renderThumbnail: () => (
      <div className="flex flex-col items-center gap-1.5">
        <span className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[11px] font-medium">
          Trigger
        </span>
        <div className="w-32 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
          <div className="h-1.5 w-16 rounded-full bg-[var(--tone-border-strong)]" />
          <div className="mt-1.5 h-1.5 w-24 rounded-full bg-[var(--tone-border)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    nameZh: "文字提示",
    exportName: "ToneTooltip",
    category: "overlay",
    registryItem: "tooltip",
    keywords: ["hint", "hover", "shortcut", "提示", "悬浮提示"],
    code: `import { ToneTooltip, ToneTooltipProvider } from "@/components/ui/tooltip";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneTooltipProvider>
      <ToneTooltip content="Copy link" shortcut="⌘C">
        <ToneButton variant="outline">Hover</ToneButton>
      </ToneTooltip>
    </ToneTooltipProvider>
  );
}`,
    props: [
      {
        name: "content",
        type: "React.ReactNode",
        descriptionZh: "提示内容。",
        descriptionEn: "Tooltip content.",
      },
      {
        name: "shortcut",
        type: "string",
        descriptionZh: "附带快捷键徽标。",
        descriptionEn: "Optional shortcut keycap.",
      },
    ],
    renderDemo: (locale) => (
      <ToneTooltipProvider>
        <div className="flex items-center gap-3">
          <ToneTooltip content={locale === "zh" ? "复制链接" : "Copy link"} shortcut="⌘C">
            <ToneButton variant="outline" size="sm">
              {locale === "zh" ? "悬停提示" : "Hover me"}
            </ToneButton>
          </ToneTooltip>
          <ToneTooltip content={locale === "zh" ? "下载资产" : "Download"} side="bottom">
            <ToneButton variant="ghost" size="icon" aria-label="Download">
              <Download className="h-4 w-4" />
            </ToneButton>
          </ToneTooltip>
        </div>
      </ToneTooltipProvider>
    ),
    renderThumbnail: () => (
      <div className="flex flex-col items-center gap-1.5">
        <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2 py-0.5 text-[10px] text-[var(--tone-ink-on-primary)]">
          Copy ⌘C
        </span>
        <span className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[11px]">
          Hover
        </span>
      </div>
    ),
  },
  {
    slug: "hover-card",
    name: "Hover Card",
    nameZh: "悬浮资料卡",
    exportName: "ToneHoverCard",
    category: "overlay",
    registryItem: "hover-card",
    keywords: ["preview", "profile", "popover", "悬浮卡", "预览卡"],
    code: `import { ToneHoverCard } from "@/components/ui/hover-card";

export function Example() {
  return (
    <ToneHoverCard trigger={<span className="underline">@tonenote</span>}>
      <div className="text-xs">Tone UI Design System</div>
    </ToneHoverCard>
  );
}`,
    props: [
      {
        name: "trigger",
        type: "React.ReactNode",
        descriptionZh: "触发预览的锚点元素。",
        descriptionEn: "Anchor element.",
      },
      {
        name: "side",
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"bottom"',
        descriptionZh: "弹出方位。",
        descriptionEn: "Preferred side.",
      },
    ],
    renderDemo: (locale) => (
      <ToneHoverCard
        trigger={
          <button
            type="button"
            className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-sm font-medium text-[var(--tone-ink)] underline decoration-[var(--tone-border-strong)] underline-offset-4"
          >
            @tonenote/ui
          </button>
        }
      >
        <div className="w-56 space-y-1.5 p-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--tone-ink)]">Tone UI</span>
            <ToneBadge tone="neutral">v2.0</ToneBadge>
          </div>
          <p className="text-xs text-[var(--tone-ink-muted)]">
            {locale === "zh"
              ? "基于 Base UI 与 Tailwind v4 的组件体系。"
              : "Base UI + Tailwind v4 component registry."}
          </p>
        </div>
      </ToneHoverCard>
    ),
    renderThumbnail: () => (
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-[11px] font-medium underline">@tonenote</span>
        <div className="w-36 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
          <div className="h-2 w-14 rounded-full bg-[var(--tone-ink)]/70" />
          <div className="mt-1.5 h-1.5 w-24 rounded-full bg-[var(--tone-border)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown Menu",
    nameZh: "下拉菜单",
    exportName: "ToneDropdownMenu",
    category: "overlay",
    registryItem: "dropdown-menu",
    keywords: ["menu", "actions", "popup", "下拉菜单", "菜单"],
    code: `import { ToneDropdownMenu } from "@/components/ui/dropdown-menu";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneDropdownMenu
      trigger={<ToneButton variant="outline">Actions</ToneButton>}
      items={[
        { id: "copy", label: "Copy", shortcut: "⌘C" },
        { type: "separator" },
        { id: "delete", label: "Delete", destructive: true },
      ]}
    />
  );
}`,
    props: [
      {
        name: "trigger",
        type: "React.ReactNode",
        descriptionZh: "菜单触发器。",
        descriptionEn: "Menu trigger.",
      },
      {
        name: "items",
        type: "ReadonlyArray<ToneDropdownMenuItem>",
        descriptionZh: "菜单项配置。",
        descriptionEn: "Menu items array.",
      },
    ],
    renderDemo: (locale) => (
      <ToneDropdownMenu
        trigger={
          <ToneButton variant="outline" size="sm">
            <MoreHorizontal className="h-4 w-4" />
            <span>{locale === "zh" ? "更多操作" : "Actions"}</span>
          </ToneButton>
        }
        items={[
          {
            id: "copy",
            label: locale === "zh" ? "复制" : "Copy",
            icon: <Copy className="h-3.5 w-3.5" />,
            shortcut: "⌘C",
          },
          {
            id: "settings",
            label: locale === "zh" ? "设置" : "Settings",
            icon: <Settings className="h-3.5 w-3.5" />,
          },
          { type: "separator" },
          {
            id: "delete",
            label: locale === "zh" ? "删除" : "Delete",
            icon: <Trash2 className="h-3.5 w-3.5" />,
            destructive: true,
          },
        ]}
      />
    ),
    renderThumbnail: () => (
      <div className="w-36 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-1 text-[11px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex justify-between rounded bg-[var(--tone-bg-hover)] px-2 py-1 text-[var(--tone-ink)]">
          <span>Copy</span>
          <span className="text-[10px] text-[var(--tone-ink-faint)]">⌘C</span>
        </div>
        <div className="px-2 py-1 text-[var(--tone-danger)]">Delete</div>
      </div>
    ),
  },
  {
    slug: "context-menu",
    name: "Context Menu",
    nameZh: "右键菜单",
    exportName: "ToneContextMenu",
    category: "overlay",
    registryItem: "context-menu",
    keywords: ["right-click", "menu", "popup", "右键菜单"],
    code: `import { ToneContextMenu } from "@/components/ui/context-menu";

export function Example() {
  return (
    <ToneContextMenu
      items={[
        { id: "copy", label: "Copy", shortcut: "⌘C" },
        { id: "delete", label: "Delete", destructive: true },
      ]}
    >
      <div className="rounded-lg border border-dashed p-8 text-xs">Right click here</div>
    </ToneContextMenu>
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneDropdownMenuItem>",
        descriptionZh: "右键菜单项。",
        descriptionEn: "Context menu items.",
      },
    ],
    renderDemo: (locale) => (
      <ToneContextMenu
        items={[
          {
            id: "copy",
            label: locale === "zh" ? "复制路径" : "Copy path",
            icon: <Copy className="h-3.5 w-3.5" />,
            shortcut: "⌘C",
          },
          {
            id: "download",
            label: locale === "zh" ? "下载" : "Download",
            icon: <Download className="h-3.5 w-3.5" />,
          },
          { type: "separator" },
          {
            id: "remove",
            label: locale === "zh" ? "移至废纸篓" : "Move to trash",
            icon: <Trash2 className="h-3.5 w-3.5" />,
            destructive: true,
          },
        ]}
      >
        <div className="flex h-28 w-64 items-center justify-center rounded-[var(--tone-radius-lg)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-xs text-[var(--tone-ink-muted)] select-none">
          {locale === "zh" ? "在此区域点击鼠标右键" : "Right-click inside this area"}
        </div>
      </ToneContextMenu>
    ),
    renderThumbnail: () => (
      <div className="flex h-16 w-40 items-center justify-center rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[11px] text-[var(--tone-ink-muted)]">
        Right click
      </div>
    ),
  },
  {
    slug: "command-dialog",
    name: "Command Dialog",
    nameZh: "命令面板",
    exportName: "ToneCommandDialog",
    category: "overlay",
    registryItem: "command-dialog",
    keywords: ["cmdk", "palette", "spotlight", "search", "命令面板", "快捷检索"],
    code: `import { ToneCommandDialog } from "@/components/ui/command-dialog";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <ToneCommandDialog
      open={open}
      onClose={() => setOpen(false)}
      items={[{ id: "new", group: "Actions", label: "New document", shortcut: "⌘N" }]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ToneCommandItem[]",
        descriptionZh: "可检索命令条目列表。",
        descriptionEn: "Searchable command items.",
      },
      { name: "open", type: "boolean", descriptionZh: "控制显隐。", descriptionEn: "Open state." },
    ],
    renderDemo: (locale) => <CommandDialogDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-40 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] pb-1.5 text-[10px] text-[var(--tone-ink-faint)]">
          <span>Search...</span>
          <ToneKbd>⌘K</ToneKbd>
        </div>
        <div className="mt-1.5 h-2 w-24 rounded-full bg-[var(--tone-border-strong)]" />
      </div>
    ),
  },
  {
    slug: "shortcut-sheet",
    name: "Shortcut Sheet",
    nameZh: "快捷键速查表",
    exportName: "ToneShortcutSheet",
    category: "overlay",
    registryItem: "extensions",
    keywords: ["hotkeys", "cheatsheet", "keyboard", "快捷键表"],
    code: `import { ToneShortcutProvider, ToneShortcutSheet } from "@/components/tone/extensions";

export function Example() {
  return (
    <ToneShortcutProvider>
      <ToneShortcutSheet open extraShortcuts={[{ id: "1", keys: "mod+k", label: "Search" }]} />
    </ToneShortcutProvider>
  );
}`,
    props: [
      {
        name: "extraShortcuts",
        type: "ReadonlyArray<{ id: string; keys: string; label: string }>",
        descriptionZh: "额外展示的快捷键条目。",
        descriptionEn: "Additional shortcuts to list.",
      },
    ],
    renderDemo: (locale) => <ShortcutSheetDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-40 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[10px]">
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">Search</span>
          <ToneKbd>⌘K</ToneKbd>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">Sidebar</span>
          <ToneKbd>⌘B</ToneKbd>
        </div>
      </div>
    ),
  },
];
