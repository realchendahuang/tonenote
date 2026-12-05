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
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(false);
  const [workspaceName, setWorkspaceName] = React.useState("tonenote-web");
  const [draft, setDraft] = React.useState("tonenote-web");

  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs text-[var(--tone-ink-muted)]">
            {isZh ? "当前工作区" : "Workspace"}
          </div>
          <div className="font-mono text-sm font-semibold text-[var(--tone-ink)]">
            {workspaceName}
          </div>
        </div>
        <ToneButton
          size="sm"
          onClick={() => {
            setDraft(workspaceName);
            setOpen(true);
          }}
        >
          {isZh ? "重命名" : "Rename"}
        </ToneButton>
      </div>
      <ToneDialog
        open={open}
        onClose={() => setOpen(false)}
        title={isZh ? "重命名工作区" : "Rename workspace"}
        footer={
          <div className="flex justify-end gap-2">
            <ToneButton variant="outline" size="sm" onClick={() => setOpen(false)}>
              {isZh ? "取消" : "Cancel"}
            </ToneButton>
            <ToneButton
              size="sm"
              onClick={() => {
                if (draft.trim()) setWorkspaceName(draft.trim());
                setOpen(false);
              }}
            >
              {isZh ? "保存" : "Save"}
            </ToneButton>
          </div>
        }
      >
        <ToneInput value={draft} onChange={(e) => setDraft(e.target.value)} />
      </ToneDialog>
    </div>
  );
}

function ConfirmDialogDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(false);
  const [revoked, setRevoked] = React.useState(false);

  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="font-mono text-xs font-semibold text-[var(--tone-ink)]">
            sk_live_•••8a2f
          </div>
          <div className="mt-0.5 text-xs text-[var(--tone-ink-muted)]">
            {revoked
              ? isZh
                ? "已吊销"
                : "Revoked"
              : isZh
                ? "生产环境只读令牌"
                : "Production read token"}
          </div>
        </div>
        <ToneButton
          variant={revoked ? "outline" : "destructive"}
          size="sm"
          onClick={() => (revoked ? setRevoked(false) : setOpen(true))}
        >
          {revoked ? (isZh ? "恢复" : "Restore") : isZh ? "吊销" : "Revoke"}
        </ToneButton>
      </div>
      <ToneConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => {
          setRevoked(true);
          setOpen(false);
        }}
        destructive
        title={isZh ? "确认吊销访问令牌？" : "Revoke access token?"}
        message={
          isZh
            ? "吊销后正在使用该密钥的请求将立即失效。"
            : "Active clients using this key will immediately lose access."
        }
        locale={locale}
      />
    </div>
  );
}

function SheetDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(false);
  const [side, setSide] = React.useState<"right" | "bottom">("right");

  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="flex items-center justify-between gap-2 pb-3 text-xs">
        <span className="font-medium text-[var(--tone-ink)]">
          {isZh ? "边缘部署配置" : "Edge Deployment"}
        </span>
        <ToneBadge tone="success" dot>
          ap-northeast-1
        </ToneBadge>
      </div>
      <div className="flex flex-wrap gap-2">
        <ToneButton
          variant="outline"
          size="sm"
          onClick={() => {
            setSide("right");
            setOpen(true);
          }}
        >
          {isZh ? "右侧抽屉" : "Right sheet"}
        </ToneButton>
        <ToneButton
          variant="outline"
          size="sm"
          onClick={() => {
            setSide("bottom");
            setOpen(true);
          }}
        >
          {isZh ? "底部抽屉" : "Bottom sheet"}
        </ToneButton>
      </div>
      <ToneSheet
        open={open}
        onClose={() => setOpen(false)}
        side={side}
        title={isZh ? "部署配置" : "Deployment settings"}
        locale={locale}
        footer={
          <div className="flex justify-end gap-2">
            <ToneButton variant="outline" size="sm" onClick={() => setOpen(false)}>
              {isZh ? "关闭" : "Close"}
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
    </div>
  );
}

function DrawerDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(false);
  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="text-sm font-semibold text-[var(--tone-ink)]">
            {isZh ? "环境变量 (2)" : "Env Vars (2)"}
          </div>
          <div className="font-mono text-[11px] text-[var(--tone-ink-muted)]">
            NODE_ENV · TONE_REGISTRY
          </div>
        </div>
        <ToneButton variant="outline" size="sm" onClick={() => setOpen(true)}>
          {isZh ? "查看面板" : "Inspect"}
        </ToneButton>
      </div>
      <ToneDrawer
        open={open}
        onClose={() => setOpen(false)}
        title={isZh ? "环境变量" : "Environment variables"}
        description={isZh ? "仅在构建时注入" : "Injected at build time"}
        locale={locale}
        footer={
          <div className="flex justify-end">
            <ToneButton size="sm" onClick={() => setOpen(false)}>
              {isZh ? "完成" : "Done"}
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
    </div>
  );
}

function DropdownMenuDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [last, setLast] = React.useState("");

  return (
    <div className="w-full max-w-sm space-y-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate font-mono text-xs font-semibold text-[var(--tone-ink)]">
            modules/glass.tsx
          </div>
          <div className="text-[11px] text-[var(--tone-ink-muted)]">
            {last || (isZh ? "14.2 KB · 点击右侧呼出操作菜单" : "14.2 KB · Click to open actions")}
          </div>
        </div>
        <ToneDropdownMenu
          trigger={
            <ToneButton variant="outline" size="sm">
              <MoreHorizontal className="h-4 w-4" />
              <span>{isZh ? "操作" : "Actions"}</span>
            </ToneButton>
          }
          items={[
            {
              id: "copy",
              label: isZh ? "复制路径" : "Copy path",
              icon: <Copy className="h-3.5 w-3.5" />,
              shortcut: "⌘C",
              onSelect: () => setLast(isZh ? "已复制 modules/glass.tsx" : "Copied path"),
            },
            {
              id: "settings",
              label: isZh ? "偏好设置" : "Settings",
              icon: <Settings className="h-3.5 w-3.5" />,
              onSelect: () => setLast(isZh ? "已打开模块设置" : "Opened module settings"),
            },
            { type: "separator" },
            {
              id: "delete",
              label: isZh ? "删除模块" : "Delete module",
              icon: <Trash2 className="h-3.5 w-3.5" />,
              destructive: true,
              onSelect: () => setLast(isZh ? "已触发删除确认" : "Delete requested"),
            },
          ]}
        />
      </div>
    </div>
  );
}

function ContextMenuDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [last, setLast] = React.useState("");

  return (
    <div className="space-y-2">
      <ToneContextMenu
        items={[
          {
            id: "copy",
            label: isZh ? "复制路径" : "Copy path",
            icon: <Copy className="h-3.5 w-3.5" />,
            shortcut: "⌘C",
            onSelect: () => setLast("copy → src/tokens.css"),
          },
          {
            id: "download",
            label: isZh ? "下载源码" : "Download",
            icon: <Download className="h-3.5 w-3.5" />,
            onSelect: () => setLast("download → tokens.css"),
          },
          { type: "separator" },
          {
            id: "remove",
            label: isZh ? "移至废纸篓" : "Move to trash",
            icon: <Trash2 className="h-3.5 w-3.5" />,
            destructive: true,
            onSelect: () => setLast("trash → tokens.css"),
          },
        ]}
      >
        <div className="flex h-28 w-72 flex-col items-center justify-center gap-1 rounded-[var(--tone-radius-xl)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-xs select-none">
          <span className="font-medium text-[var(--tone-ink)]">
            {isZh ? "在此区域点击鼠标右键" : "Right-click inside this box"}
          </span>
          <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">
            {last || "src/styles/tone-tokens.css"}
          </span>
        </div>
      </ToneContextMenu>
    </div>
  );
}

function CommandDialogDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(false);
  const [picked, setPicked] = React.useState(isZh ? "新建文档" : "New document");

  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="flex items-center justify-between gap-2 pb-3 text-xs">
        <span className="text-[var(--tone-ink-muted)]">{isZh ? "最近执行" : "Last command"}</span>
        <ToneBadge tone="neutral">{picked}</ToneBadge>
      </div>
      <ToneButton
        variant="outline"
        className="w-full justify-between"
        onClick={() => setOpen(true)}
      >
        <span className="inline-flex items-center gap-2 text-[var(--tone-ink-muted)]">
          <Search className="h-3.5 w-3.5" />
          <span>{isZh ? "搜索命令或跳转页面..." : "Type a command or search..."}</span>
        </span>
        <ToneKbd>⌘K</ToneKbd>
      </ToneButton>

      <ToneCommandDialog
        open={open}
        onClose={() => setOpen(false)}
        locale={locale}
        items={[
          {
            id: "new-doc",
            group: isZh ? "操作" : "Actions",
            label: isZh ? "新建文档" : "New document",
            hint: "docs/new",
            shortcut: "⌘N",
            onSelect: () => setPicked(isZh ? "新建文档" : "New document"),
          },
          {
            id: "deploy",
            group: isZh ? "操作" : "Actions",
            label: isZh ? "部署预览环境" : "Deploy preview",
            hint: "workers",
            shortcut: "⌘⇧D",
            onSelect: () => setPicked(isZh ? "部署预览环境" : "Deploy preview"),
          },
          {
            id: "tokens",
            group: isZh ? "导航" : "Navigation",
            label: "Design Tokens",
            hint: "/foundations",
            onSelect: () => setPicked("Design Tokens"),
          },
        ]}
      />
    </div>
  );
}

function ShortcutSheetDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(false);
  return (
    <ToneShortcutProvider enableDefaultSheetShortcut={false}>
      <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
        <div className="mb-3 space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[var(--tone-ink-muted)]">
              {isZh ? "全局检索" : "Quick search"}
            </span>
            <ToneKbd>⌘K</ToneKbd>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--tone-ink-muted)]">
              {isZh ? "折叠侧边栏" : "Toggle sidebar"}
            </span>
            <ToneKbd>⌘B</ToneKbd>
          </div>
        </div>
        <ToneButton variant="outline" size="sm" className="w-full" onClick={() => setOpen(true)}>
          <Keyboard className="h-3.5 w-3.5" />
          <span>{isZh ? "展开完整快捷键表" : "Open full shortcut sheet"}</span>
        </ToneButton>
      </div>
      <ToneShortcutSheet
        open={open}
        onClose={() => setOpen(false)}
        locale={locale}
        extraShortcuts={[
          {
            id: "s1",
            keys: "mod+k",
            label: isZh ? "全局检索" : "Quick search",
            group: "Navigation",
          },
          {
            id: "s2",
            keys: "mod+b",
            label: isZh ? "折叠侧边栏" : "Toggle sidebar",
            group: "Layout",
          },
          {
            id: "s3",
            keys: "g c",
            label: isZh ? "跳转组件库" : "Go to components",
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
        Workspace settings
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
      <div className="w-44 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 text-left shadow-[var(--tone-shadow-sm)]">
        <div className="text-[10px] font-semibold text-[var(--tone-ink)]">Rename workspace</div>
        <div className="mt-1.5 rounded border border-[var(--tone-border)] bg-[var(--tone-bg-input)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--tone-ink-muted)]">
          tonenote-web
        </div>
        <div className="mt-2 flex justify-end gap-1 text-[9px]">
          <span className="rounded border border-[var(--tone-border)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]">
            Cancel
          </span>
          <span className="rounded bg-[var(--tone-primary)] px-1.5 py-0.5 text-[var(--tone-ink-on-primary)]">
            Save
          </span>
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
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="destructive" onClick={() => setOpen(true)}>Revoke</ToneButton>
      <ToneConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        destructive
        title="Revoke access token?"
      />
    </>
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
      <div className="w-44 rounded-[var(--tone-radius-lg)] border border-[var(--tone-danger)]/35 bg-[var(--tone-bg-surface)] p-2.5 text-left shadow-[var(--tone-shadow-xs)]">
        <div className="text-[10px] font-semibold text-[var(--tone-ink)]">Revoke token?</div>
        <div className="mt-0.5 text-[9px] text-[var(--tone-ink-muted)]">Cannot be undone.</div>
        <div className="mt-2 flex justify-end gap-1 text-[9px]">
          <span className="rounded border border-[var(--tone-border)] px-1.5 py-0.5">Cancel</span>
          <span className="rounded bg-[var(--tone-danger)] px-1.5 py-0.5 text-white">Revoke</span>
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
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="outline" onClick={() => setOpen(true)}>Open sheet</ToneButton>
      <ToneSheet open={open} onClose={() => setOpen(false)} side="right" title="Settings">
        Panel content
      </ToneSheet>
    </>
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
      <div className="relative h-20 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] shadow-[var(--tone-shadow-xs)]">
        <div className="space-y-1 p-2 opacity-40">
          <div className="h-2 w-14 rounded-sm bg-[var(--tone-ink)]/30" />
          <div className="h-2 w-10 rounded-sm bg-[var(--tone-ink)]/20" />
        </div>
        <div className="absolute inset-y-0 right-0 flex w-24 flex-col justify-between border-l border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 text-left shadow-[var(--tone-shadow-sm)]">
          <div className="flex items-center justify-between text-[10px] font-semibold text-[var(--tone-ink)]">
            <span>Deploy</span>
            <span className="text-[var(--tone-ink-faint)]">×</span>
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-[var(--tone-ink-muted)]">
            <span>NRT-04</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-success)]" />
          </div>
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
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="outline" onClick={() => setOpen(true)}>Open drawer</ToneButton>
      <ToneDrawer open={open} onClose={() => setOpen(false)} title="Environment">
        NODE_ENV=production
      </ToneDrawer>
    </>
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
      <div className="relative h-20 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] shadow-[var(--tone-shadow-xs)]">
        <div className="absolute inset-x-0 bottom-0 h-14 rounded-t-[var(--tone-radius-md)] border-t border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-left shadow-[var(--tone-shadow-sm)]">
          <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-[var(--tone-border-strong)]" />
          <div className="flex items-center justify-between text-[10px] font-semibold text-[var(--tone-ink)]">
            <span>Env Vars</span>
            <span className="font-mono text-[9px] text-[var(--tone-accent-ink)]">2 keys</span>
          </div>
          <div className="mt-0.5 font-mono text-[9px] text-[var(--tone-ink-muted)]">
            NODE_ENV=prod
          </div>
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
    <TonePopover trigger={<ToneButton variant="outline">Build info</ToneButton>}>
      <div className="text-xs">Branch: main · Commit: dd78bf2</div>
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
      <div className="flex w-full max-w-sm items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
        <div className="min-w-0">
          <div className="font-mono text-xs font-semibold text-[var(--tone-ink)]">
            v12.0.4 · main
          </div>
          <div className="text-[11px] text-[var(--tone-ink-muted)]">
            {locale === "zh" ? "点击查看完整构建元数据" : "Click to inspect build metadata"}
          </div>
        </div>
        <TonePopover
          trigger={
            <ToneButton variant="outline" size="sm">
              {locale === "zh" ? "构建详情" : "Inspect"}
            </ToneButton>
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
              <span className="font-mono text-[var(--tone-ink)]">3345e84</span>
            </div>
            <div className="flex justify-between text-[var(--tone-ink-muted)]">
              <span>Registry</span>
              <span className="font-mono text-[var(--tone-success-ink)]">87 items</span>
            </div>
          </div>
        </TonePopover>
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex flex-col items-center gap-1.5">
        <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--tone-ink)]">
          Inspect
        </span>
        <div className="w-40 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-left text-[10px] shadow-[var(--tone-shadow-sm)]">
          <div className="font-medium text-[var(--tone-ink)]">Build metadata</div>
          <div className="font-mono text-[9px] text-[var(--tone-ink-muted)]">main · 3345e84</div>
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
        <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
          <ToneTooltip content={locale === "zh" ? "复制链接" : "Copy link"} shortcut="⌘C">
            <ToneButton variant="outline" size="sm">
              <Copy className="h-3.5 w-3.5" />
              <span>{locale === "zh" ? "复制" : "Copy"}</span>
            </ToneButton>
          </ToneTooltip>
          <ToneTooltip content={locale === "zh" ? "下载资产包" : "Download bundle"} shortcut="⌘D">
            <ToneButton variant="ghost" size="icon" aria-label="Download">
              <Download className="h-4 w-4" />
            </ToneButton>
          </ToneTooltip>
          <ToneTooltip content={locale === "zh" ? "偏好设置" : "Preferences"} shortcut="⌘,">
            <ToneButton variant="ghost" size="icon" aria-label="Settings">
              <Settings className="h-4 w-4" />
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
        <ToneButton variant="outline" size="sm">
          Hover
        </ToneButton>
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
    <ToneHoverCard trigger={<span className="underline">@tonenote/ui</span>}>
      <div className="text-xs">Tone UI Design System · v2.0</div>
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
      <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-[var(--tone-ink-secondary)]">
            <span>{locale === "zh" ? "维护团队" : "Maintained by"}</span>
            <ToneHoverCard
              trigger={
                <button
                  type="button"
                  className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1 py-0.5 font-mono text-xs font-semibold text-[var(--tone-ink)] underline decoration-[var(--tone-border-strong)] underline-offset-4 hover:text-[var(--tone-accent-ink)]"
                >
                  @tonenote/ui
                </button>
              }
            >
              <div className="w-56 space-y-1.5 p-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--tone-ink)]">Tone UI</span>
                  <ToneBadge tone="accent">v12.0</ToneBadge>
                </div>
                <p className="text-xs text-[var(--tone-ink-muted)]">
                  {locale === "zh"
                    ? "基于 Base UI 与 Tailwind v4 的跨端设计系统。"
                    : "Base UI + Tailwind v4 cross-platform design system."}
                </p>
              </div>
            </ToneHoverCard>
          </div>
          <ToneBadge tone="neutral">Hover</ToneBadge>
        </div>
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex flex-col items-center gap-1.5">
        <span className="font-mono text-[10px] font-medium underline">@tonenote/ui</span>
        <div className="w-40 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-left shadow-[var(--tone-shadow-xs)]">
          <div className="flex justify-between text-[10px] font-semibold">
            <span>Tone UI</span>
            <span className="text-[var(--tone-accent-ink)]">v2.0</span>
          </div>
          <div className="text-[9px] text-[var(--tone-ink-muted)]">Base UI + Tailwind v4</div>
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
    renderDemo: (locale) => <DropdownMenuDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-40 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-1 text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex justify-between rounded bg-[var(--tone-bg-hover)] px-2 py-1 font-medium text-[var(--tone-ink)]">
          <span>Copy path</span>
          <span className="font-mono text-[9px] text-[var(--tone-ink-faint)]">⌘C</span>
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
        descriptionZh: "右键菜单项数组。",
        descriptionEn: "Context menu items.",
      },
      {
        name: "children",
        type: "React.ReactNode",
        descriptionZh: "响应右键触发的包裹区域。",
        descriptionEn: "Right-click target region.",
      },
    ],
    renderDemo: (locale) => <ContextMenuDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex h-20 w-44 items-center justify-center rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]">
        <div className="w-32 translate-x-2 translate-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-1 text-left text-[9px] shadow-[var(--tone-shadow-sm)]">
          <div className="flex justify-between rounded bg-[var(--tone-bg-hover)] px-1.5 py-0.5 font-medium text-[var(--tone-ink)]">
            <span>Copy path</span>
            <span className="font-mono text-[var(--tone-ink-faint)]">⌘C</span>
          </div>
          <div className="px-1.5 py-0.5 text-[var(--tone-danger)]">Move to trash</div>
        </div>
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
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="outline" onClick={() => setOpen(true)}>⌘K</ToneButton>
      <ToneCommandDialog
        open={open}
        onClose={() => setOpen(false)}
        items={[{ id: "new", group: "Actions", label: "New document", shortcut: "⌘N" }]}
      />
    </>
  );
}`,
    props: [
      {
        name: "items",
        type: "ToneCommandItem[]",
        descriptionZh: "可检索命令条目（支持 keywords 隐藏检索词）。",
        descriptionEn: "Searchable command items.",
      },
      { name: "open", type: "boolean", descriptionZh: "控制显隐。", descriptionEn: "Open state." },
    ],
    renderDemo: (locale) => <CommandDialogDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 text-left shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] pb-1.5 text-[10px] text-[var(--tone-ink-faint)]">
          <span>Search...</span>
          <ToneKbd>⌘K</ToneKbd>
        </div>
        <div className="mt-1.5 flex items-center justify-between rounded bg-[var(--tone-bg-hover)] px-1.5 py-0.5 text-[9px] text-[var(--tone-ink)]">
          <span>New document</span>
          <span className="font-mono opacity-60">⌘N</span>
        </div>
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
      <ToneShortcutSheet
        open
        extraShortcuts={[{ id: "1", keys: "mod+k", label: "Search" }]}
      />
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
      {
        name: "open",
        type: "boolean",
        descriptionZh: "受控开关状态。",
        descriptionEn: "Controlled open state.",
      },
    ],
    renderDemo: (locale) => <ShortcutSheetDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[10px]">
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
