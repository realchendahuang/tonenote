import {
  ToneActionSheet,
  ToneBottomTabBar,
  ToneDesktopTitlebar,
  ToneDynamicPill,
  ToneFloatingDock,
  ToneFluidTray,
  ToneMobileHeader,
  TonePullRefresh,
  ToneSelectionToolbar,
  ToneSwipeRow,
  type ToneDynamicPillStatus,
} from "@registry/systems/brands/tone/extensions";
import {
  ToneGlass,
  ToneGlassPill,
  ToneProgressiveBlur,
  ToneScrollHeader,
} from "@registry/systems/brands/tone/modules/glass";
import {
  ToneAnimatedItem,
  ToneAnimatedList,
  ToneBadge,
  ToneButton,
  ToneTransitionPanel,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import {
  Archive,
  Bell,
  Compass,
  Copy,
  Highlighter,
  Home,
  MessageSquare,
  Plus,
  Search,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

function ScrollHeaderDemo({ locale }: { locale: Locale }) {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  return (
    <div
      ref={scrollRef}
      className="relative h-56 w-full max-w-md overflow-y-auto rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)]"
    >
      <ToneScrollHeader scrollTargetRef={scrollRef} threshold={12}>
        <div className="flex w-full items-center justify-between text-xs">
          <span className="font-semibold text-[var(--tone-ink)]">Tone Docs</span>
          <span className="text-[var(--tone-ink-muted)]">
            {locale === "zh" ? "向下滚动触发玻璃吸顶" : "Scroll to crystallize"}
          </span>
        </div>
      </ToneScrollHeader>
      <div className="space-y-3 p-4">
        {Array.from({ length: 8 }, (_, idx) => (
          <div
            key={idx}
            className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-xs text-[var(--tone-ink-secondary)]"
          >
            Section 0{idx + 1}
          </div>
        ))}
      </div>
    </div>
  );
}

function FluidTrayDemo({ locale }: { locale: Locale }) {
  const [step, setStep] = React.useState<"root" | "detail">("root");
  return (
    <div className="w-full max-w-sm">
      <ToneFluidTray
        open
        placement="inline"
        viewKey={step}
        title={step === "root" ? (locale === "zh" ? "快速配置" : "Quick setup") : "API Token"}
        onBack={step === "detail" ? () => setStep("root") : undefined}
      >
        {step === "root" ? (
          <div className="space-y-2">
            <ToneButton
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => setStep("detail")}
            >
              {locale === "zh" ? "进入下一级视图 →" : "Open nested view →"}
            </ToneButton>
          </div>
        ) : (
          <div className="space-y-2 text-xs text-[var(--tone-ink-secondary)]">
            <div className="rounded bg-[var(--tone-bg-subtle)] p-2 font-mono">sk_live_94f2a8c</div>
            <ToneButton size="sm" className="w-full" onClick={() => setStep("root")}>
              {locale === "zh" ? "返回" : "Back"}
            </ToneButton>
          </div>
        )}
      </ToneFluidTray>
    </div>
  );
}

function DynamicPillDemo({ locale }: { locale: Locale }) {
  const [status, setStatus] = React.useState<ToneDynamicPillStatus>("loading");
  return (
    <div className="flex flex-col items-center gap-4">
      <ToneDynamicPill
        position="inline"
        status={status}
        label={
          status === "idle"
            ? "Ready"
            : status === "loading"
              ? locale === "zh"
                ? "正在同步..."
                : "Syncing..."
              : status === "success"
                ? locale === "zh"
                  ? "同步完成"
                  : "Synced"
                : locale === "zh"
                  ? "同步失败"
                  : "Sync failed"
        }
        detail="24 ms"
        expandedContent={
          <div className="text-xs text-[var(--tone-ink-secondary)]">
            {locale === "zh" ? "86 个注册表模块校验完成" : "86 registry items verified"}
          </div>
        }
      />
      <div className="flex flex-wrap justify-center gap-1.5">
        {(["idle", "loading", "success", "error"] as const).map((s) => (
          <ToneButton
            key={s}
            size="sm"
            variant={status === s ? "primary" : "outline"}
            onClick={() => setStatus(s)}
          >
            {s}
          </ToneButton>
        ))}
      </div>
    </div>
  );
}

function SelectionToolbarDemo({ locale }: { locale: Locale }) {
  const [lastAction, setLastAction] = React.useState("");
  return (
    <div className="w-full max-w-md space-y-2">
      <ToneSelectionToolbar
        onAction={(id, text) => setLastAction(`${id}: "${text.slice(0, 24)}"`)}
        actions={[
          {
            id: "copy",
            label: locale === "zh" ? "复制" : "Copy",
            icon: <Copy className="h-3.5 w-3.5" />,
          },
          {
            id: "highlight",
            label: locale === "zh" ? "高亮" : "Highlight",
            icon: <Highlighter className="h-3.5 w-3.5" />,
          },
          { id: "ask", label: "AI", icon: <Sparkles className="h-3.5 w-3.5" /> },
        ]}
      >
        <p className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 text-sm leading-relaxed text-[var(--tone-ink)]">
          {locale === "zh"
            ? "请用鼠标划选这段文字中的任意词句，液态玻璃悬浮操作条会在选区上方弹出。"
            : "Select any phrase inside this paragraph to reveal the floating Liquid Glass selection toolbar."}
        </p>
      </ToneSelectionToolbar>
      {lastAction ? (
        <div className="text-center font-mono text-xs text-[var(--tone-ink-muted)]">
          {lastAction}
        </div>
      ) : null}
    </div>
  );
}

function TransitionPanelDemo({ locale }: { locale: Locale }) {
  const [idx, setIdx] = React.useState(0);
  const items = [
    {
      title: "01 · Tokens",
      body: locale === "zh" ? "语义化 CSS 自定义变量" : "Semantic CSS variables",
    },
    {
      title: "02 · Primitives",
      body: locale === "zh" ? "66 个独立 Base UI 组件" : "66 standalone Base UI primitives",
    },
    {
      title: "03 · Showcases",
      body: locale === "zh" ? "7 套真实交互样板房" : "7 interactive reference scenes",
    },
  ];
  return (
    <div className="w-full max-w-sm space-y-3">
      <div className="flex justify-center gap-1.5">
        {items.map((item, i) => (
          <ToneButton
            key={item.title}
            size="sm"
            variant={idx === i ? "primary" : "outline"}
            onClick={() => setIdx(i)}
          >
            0{i + 1}
          </ToneButton>
        ))}
      </div>
      <ToneTransitionPanel
        activeKey={idx}
        className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4"
      >
        <div className="text-sm font-medium text-[var(--tone-ink)]">{items[idx].title}</div>
        <div className="mt-1 text-xs text-[var(--tone-ink-muted)]">{items[idx].body}</div>
      </ToneTransitionPanel>
    </div>
  );
}

function AnimatedListDemo({ locale }: { locale: Locale }) {
  const [items, setItems] = React.useState([
    { id: "1", text: "button.tsx" },
    { id: "2", text: "dialog.tsx" },
    { id: "3", text: "tabs.tsx" },
  ]);
  const addItem = () => {
    const id = String(Date.now());
    setItems((prev) => [{ id, text: `module-${prev.length + 1}.tsx` }, ...prev.slice(0, 4)]);
  };
  return (
    <div className="w-full max-w-xs space-y-3">
      <div className="flex justify-center">
        <ToneButton size="sm" variant="outline" onClick={addItem}>
          <Plus className="h-3.5 w-3.5" />
          <span>{locale === "zh" ? "插入条目" : "Prepend item"}</span>
        </ToneButton>
      </div>
      <ToneAnimatedList className="space-y-1.5">
        {items.map((item) => (
          <ToneAnimatedItem
            key={item.id}
            className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 font-mono text-xs"
          >
            <span>{item.text}</span>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
              className="cursor-pointer text-[var(--tone-ink-faint)] hover:text-[var(--tone-ink)]"
            >
              ×
            </button>
          </ToneAnimatedItem>
        ))}
      </ToneAnimatedList>
    </div>
  );
}

function BottomTabBarDemo({ locale }: { locale: Locale }) {
  const [active, setActive] = React.useState("home");
  return (
    <div className="w-full max-w-sm">
      <ToneBottomTabBar
        position="static"
        variant="floating"
        activeId={active}
        onChange={setActive}
        locale={locale}
        items={[
          {
            id: "home",
            label: locale === "zh" ? "首页" : "Home",
            icon: <Home className="h-4 w-4" />,
          },
          {
            id: "explore",
            label: locale === "zh" ? "发现" : "Explore",
            icon: <Compass className="h-4 w-4" />,
          },
          {
            id: "inbox",
            label: locale === "zh" ? "消息" : "Inbox",
            icon: <MessageSquare className="h-4 w-4" />,
            badge: 3,
          },
          {
            id: "me",
            label: locale === "zh" ? "我的" : "Profile",
            icon: <User className="h-4 w-4" />,
          },
        ]}
      />
    </div>
  );
}

function FloatingDockDemo({ locale }: { locale: Locale }) {
  const [active, setActive] = React.useState("home");
  const [search, setSearch] = React.useState("");
  return (
    <ToneFloatingDock
      activeId={active}
      onChange={setActive}
      searchable
      searchValue={search}
      onSearchChange={setSearch}
      locale={locale}
      items={[
        {
          id: "home",
          label: locale === "zh" ? "首页" : "Home",
          icon: <Home className="h-4 w-4" />,
        },
        {
          id: "search",
          label: locale === "zh" ? "发现" : "Explore",
          icon: <Compass className="h-4 w-4" />,
        },
        {
          id: "alerts",
          label: locale === "zh" ? "通知" : "Alerts",
          icon: <Bell className="h-4 w-4" />,
          badge: 2,
        },
      ]}
    />
  );
}

function ActionSheetDemo({ locale }: { locale: Locale }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="outline" onClick={() => setOpen(true)}>
        {locale === "zh" ? "打开操作菜单" : "Open action sheet"}
      </ToneButton>
      <ToneActionSheet
        open={open}
        onClose={() => setOpen(false)}
        title={locale === "zh" ? "文件操作" : "File actions"}
        locale={locale}
        actions={[
          {
            id: "copy",
            label: locale === "zh" ? "复制链接" : "Copy link",
            icon: <Copy className="h-4 w-4" />,
            onSelect: () => setOpen(false),
          },
          {
            id: "archive",
            label: locale === "zh" ? "归档" : "Archive",
            icon: <Archive className="h-4 w-4" />,
            onSelect: () => setOpen(false),
          },
          {
            id: "delete",
            label: locale === "zh" ? "删除" : "Delete",
            icon: <Trash2 className="h-4 w-4" />,
            destructive: true,
            onSelect: () => setOpen(false),
          },
        ]}
      />
    </>
  );
}

function SwipeRowDemo({ locale }: { locale: Locale }) {
  const [log, setLog] = React.useState("");
  return (
    <div className="w-full max-w-sm space-y-2">
      <ToneSwipeRow
        actions={[
          {
            id: "archive",
            label: locale === "zh" ? "归档" : "Archive",
            icon: <Archive className="h-4 w-4" />,
            tone: "accent",
            onClick: () => setLog("Archived"),
          },
          {
            id: "delete",
            label: locale === "zh" ? "删除" : "Delete",
            icon: <Trash2 className="h-4 w-4" />,
            tone: "destructive",
            onClick: () => setLog("Deleted"),
          },
        ]}
      >
        <div className="flex items-center justify-between border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3 text-xs">
          <div>
            <div className="font-medium text-[var(--tone-ink)]">Release v2.0.4</div>
            <div className="text-[var(--tone-ink-muted)]">
              {locale === "zh" ? "向左拖拽展开操作" : "Swipe left to reveal actions"}
            </div>
          </div>
          <ToneBadge tone="neutral">2m</ToneBadge>
        </div>
      </ToneSwipeRow>
      {log ? <div className="text-center text-xs text-[var(--tone-ink-muted)]">{log}</div> : null}
    </div>
  );
}

function PullRefreshDemo({ locale }: { locale: Locale }) {
  const [count, setCount] = React.useState(0);
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
      <TonePullRefresh
        onRefresh={async () => {
          await new Promise((r) => window.setTimeout(r, 600));
          setCount((c) => c + 1);
        }}
      >
        <div className="space-y-2 p-4 text-center text-xs">
          <div className="font-medium text-[var(--tone-ink)]">
            {locale === "zh" ? `刷新次数：${count}` : `Refreshes: ${count}`}
          </div>
          <div className="text-[var(--tone-ink-muted)]">
            {locale === "zh" ? "向下拖动触控板/手指触发刷新" : "Pull down to trigger refresh"}
          </div>
        </div>
      </TonePullRefresh>
    </div>
  );
}

export const FLUID_MOBILE_ENTRIES: readonly ComponentDocEntry[] = [
  // ── Fluid & Glass (9) ──
  {
    slug: "glass",
    name: "Liquid Glass",
    nameZh: "液态玻璃",
    exportName: "ToneGlass",
    category: "fluid",
    registryItem: "glass",
    keywords: ["frost", "blur", "refraction", "specular", "surface", "毛玻璃", "液态玻璃"],
    code: `import { ToneGlass } from "@/components/tone/glass";

export function Example() {
  return (
    <ToneGlass variant="regular" rounded="xl" interactive specularGlint className="p-5">
      Liquid Glass Surface
    </ToneGlass>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"regular" | "clear" | "elevated"',
        defaultValue: '"regular"',
        descriptionZh: "透光与磨砂档位。",
        descriptionEn: "Optical frost preset.",
      },
      {
        name: "specularGlint",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "指针跟随高光。",
        descriptionEn: "Pointer-tracking specular highlight.",
      },
    ],
    renderDemo: (locale) => (
      <div className="relative flex w-full max-w-md items-center justify-center overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 22% 28%, color-mix(in srgb, var(--tone-accent) 26%, transparent), transparent 55%), radial-gradient(circle at 78% 72%, color-mix(in srgb, var(--tone-ink) 12%, transparent), transparent 55%)",
          }}
        />
        <ToneGlass
          variant="regular"
          rounded="xl"
          interactive
          specularGlint
          className="relative z-10 w-full max-w-xs p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--tone-ink)]">Liquid Glass</span>
            <ToneBadge tone="neutral">Regular</ToneBadge>
          </div>
          <p className="mt-1.5 text-xs text-[var(--tone-ink-secondary)]">
            {locale === "zh"
              ? "移动指针观察边缘高光折射。"
              : "Move pointer to inspect specular rim glint."}
          </p>
        </ToneGlass>
      </div>
    ),
    renderThumbnail: () => (
      <div className="relative flex h-20 w-40 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg)]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 25% 30%, color-mix(in srgb, var(--tone-accent) 30%, transparent), transparent 60%)",
          }}
        />
        <div className="relative rounded-[var(--tone-radius-md)] border border-white/30 bg-white/40 px-3 py-1.5 text-[11px] font-medium backdrop-blur-md dark:bg-white/10">
          Glass
        </div>
      </div>
    ),
  },
  {
    slug: "glass-pill",
    name: "Glass Pill",
    nameZh: "玻璃胶囊",
    exportName: "ToneGlassPill",
    category: "fluid",
    registryItem: "glass",
    keywords: ["capsule", "floating", "chip", "glass", "胶囊"],
    code: `import { ToneGlassPill } from "@/components/tone/glass";
import { Sparkles } from "lucide-react";

export function Example() {
  return (
    <ToneGlassPill interactive icon={<Sparkles className="h-3.5 w-3.5" />} badge="v2">
      Tone Glass
    </ToneGlassPill>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"regular" | "clear"',
        defaultValue: '"regular"',
        descriptionZh: "磨砂透光风格。",
        descriptionEn: "Glass clarity variant.",
      },
      {
        name: "badge",
        type: "React.ReactNode",
        descriptionZh: "右侧角标。",
        descriptionEn: "Trailing badge.",
      },
    ],
    renderDemo: () => (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ToneGlassPill interactive icon={<Sparkles className="h-3.5 w-3.5" />} badge="v2.0">
          Liquid Pill
        </ToneGlassPill>
        <ToneGlassPill variant="clear" interactive icon={<Search className="h-3.5 w-3.5" />}>
          Clear Pill
        </ToneGlassPill>
      </div>
    ),
    renderThumbnail: () => (
      <ToneGlassPill icon={<Sparkles className="h-3 w-3" />} badge="v2">
        Pill
      </ToneGlassPill>
    ),
  },
  {
    slug: "progressive-blur",
    name: "Progressive Blur",
    nameZh: "渐进羽化模糊",
    exportName: "ToneProgressiveBlur",
    category: "fluid",
    registryItem: "glass",
    keywords: ["backdrop", "fade", "edge", "feather", "渐进模糊"],
    code: `import { ToneProgressiveBlur } from "@/components/tone/glass";

export function Example() {
  return (
    <div className="relative h-40 overflow-hidden rounded-xl border">
      <div className="p-4 text-sm">Content underneath</div>
      <ToneProgressiveBlur edge="bottom" height={56} intensity="regular" />
    </div>
  );
}`,
    props: [
      {
        name: "edge",
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"bottom"',
        descriptionZh: "模糊渐隐方向。",
        descriptionEn: "Edge orientation.",
      },
      {
        name: "intensity",
        type: '"subtle" | "regular" | "strong"',
        defaultValue: '"regular"',
        descriptionZh: "模糊强度档位。",
        descriptionEn: "Blur strength preset.",
      },
    ],
    renderDemo: () => (
      <div className="relative h-44 w-full max-w-sm overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <div className="space-y-2 p-4 font-mono text-xs text-[var(--tone-ink)]">
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} className="rounded bg-[var(--tone-bg-subtle)] px-3 py-1.5">
              layer-0{i + 1} · backdrop-filter
            </div>
          ))}
        </div>
        <ToneProgressiveBlur edge="bottom" height={64} intensity="strong" />
      </div>
    ),
    renderThumbnail: () => (
      <div className="relative h-16 w-40 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
        <div className="space-y-1.5">
          <div className="h-2 w-28 rounded-full bg-[var(--tone-ink)]/70" />
          <div className="h-2 w-24 rounded-full bg-[var(--tone-ink)]/45" />
          <div className="h-2 w-20 rounded-full bg-[var(--tone-ink)]/20 blur-[1px]" />
        </div>
      </div>
    ),
  },
  {
    slug: "scroll-header",
    name: "Scroll Header",
    nameZh: "滚动吸顶玻璃栏",
    exportName: "ToneScrollHeader",
    category: "fluid",
    registryItem: "glass",
    keywords: ["sticky", "navbar", "scroll", "blur", "吸顶栏"],
    code: `import { ToneScrollHeader } from "@/components/tone/glass";

export function Example() {
  return (
    <ToneScrollHeader threshold={16}>
      <div>Navigation</div>
    </ToneScrollHeader>
  );
}`,
    props: [
      {
        name: "threshold",
        type: "number",
        defaultValue: "12",
        descriptionZh: "触发凝结状态的滚动像素阈值。",
        descriptionEn: "Scroll threshold in px.",
      },
    ],
    renderDemo: (locale) => <ScrollHeaderDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="h-20 w-40 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <div className="h-6 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]/80 px-2 text-[9px] leading-6 font-medium">
          Sticky Header
        </div>
      </div>
    ),
  },
  {
    slug: "fluid-tray",
    name: "Fluid Tray",
    nameZh: "流体多级托盘",
    exportName: "ToneFluidTray",
    category: "fluid",
    registryItem: "fluid",
    keywords: ["family", "morph", "sheet", "drawer", "spring", "流体托盘"],
    code: `import { ToneFluidTray } from "@/components/tone/fluid";

export function Example() {
  return (
    <ToneFluidTray open placement="inline" viewKey="root" title="Quick setup">
      Tray content
    </ToneFluidTray>
  );
}`,
    props: [
      {
        name: "viewKey",
        type: "string",
        descriptionZh: "视图标识，切换时自动高度平滑变形。",
        descriptionEn: "Active view key triggering height morph.",
      },
      {
        name: "placement",
        type: '"bottom" | "center" | "inline"',
        defaultValue: '"bottom"',
        descriptionZh: "停靠位置或内嵌展示。",
        descriptionEn: "Tray placement mode.",
      },
    ],
    renderDemo: (locale) => <FluidTrayDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-40 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-sm)]">
        <div className="h-2 w-16 rounded-full bg-[var(--tone-ink)]/75" />
        <div className="mt-2 h-6 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]" />
      </div>
    ),
  },
  {
    slug: "dynamic-pill",
    name: "Dynamic Pill",
    nameZh: "灵动状态胶囊",
    exportName: "ToneDynamicPill",
    category: "fluid",
    registryItem: "fluid",
    keywords: ["island", "status", "live", "capsule", "灵动岛", "状态胶囊"],
    code: `import { ToneDynamicPill } from "@/components/tone/fluid";

export function Example() {
  return <ToneDynamicPill position="inline" status="loading" label="Syncing..." detail="24 ms" />;
}`,
    props: [
      {
        name: "status",
        type: '"idle" | "loading" | "success" | "error"',
        descriptionZh: "实时运行状态。",
        descriptionEn: "Operational status.",
      },
      {
        name: "expandedContent",
        type: "React.ReactNode",
        descriptionZh: "点击展开后的详情内容。",
        descriptionEn: "Expanded detail panel.",
      },
    ],
    renderDemo: (locale) => <DynamicPillDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="inline-flex items-center gap-2 rounded-full bg-[var(--tone-primary)] px-3 py-1 text-[10px] font-medium text-[var(--tone-ink-on-primary)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-success)]" />
        <span>Synced · 24ms</span>
      </div>
    ),
  },
  {
    slug: "selection-toolbar",
    name: "Selection Toolbar",
    nameZh: "划词悬浮工具栏",
    exportName: "ToneSelectionToolbar",
    category: "fluid",
    registryItem: "fluid",
    keywords: ["text", "highlight", "popover", "editor", "划词", "选中工具条"],
    code: `import { ToneSelectionToolbar } from "@/components/tone/fluid";

export function Example() {
  return (
    <ToneSelectionToolbar actions={[{ id: "copy", label: "Copy" }]}>
      <p>Select any phrase to show the toolbar.</p>
    </ToneSelectionToolbar>
  );
}`,
    props: [
      {
        name: "actions",
        type: "ReadonlyArray<ToneSelectionAction>",
        descriptionZh: "悬浮栏按钮列表。",
        descriptionEn: "Floating toolbar actions.",
      },
    ],
    renderDemo: (locale) => <SelectionToolbarDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex flex-col items-center gap-1.5">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--tone-primary)] px-2.5 py-1 text-[9px] text-[var(--tone-ink-on-primary)]">
          <span>Copy</span>
          <span>·</span>
          <span>AI</span>
        </div>
        <div className="rounded bg-[var(--tone-accent-soft)] px-2 py-0.5 text-[10px] text-[var(--tone-ink)]">
          Selected text
        </div>
      </div>
    ),
  },
  {
    slug: "transition-panel",
    name: "Transition Panel",
    nameZh: "动效切换容器",
    exportName: "ToneTransitionPanel",
    category: "fluid",
    registryItem: "transition-panel",
    keywords: ["motion", "animate", "swap", "panel", "过渡面板"],
    code: `import { ToneTransitionPanel } from "@/components/ui/transition-panel";

export function Example() {
  return <ToneTransitionPanel activeKey={0}>Panel content</ToneTransitionPanel>;
}`,
    props: [
      {
        name: "activeKey",
        type: "string | number",
        descriptionZh: "变化时触发方向性弹簧切换。",
        descriptionEn: "Key driving transitions.",
      },
    ],
    renderDemo: (locale) => <TransitionPanelDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex items-center gap-1.5">
        <span className="h-10 w-10 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] opacity-45" />
        <span className="h-12 w-16 rounded-[var(--tone-radius-md)] border border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]" />
        <span className="h-10 w-10 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] opacity-45" />
      </div>
    ),
  },
  {
    slug: "animated-list",
    name: "Animated List",
    nameZh: "动效列表",
    exportName: "ToneAnimatedList",
    category: "fluid",
    registryItem: "animated-list",
    keywords: ["list", "spring", "reorder", "insert", "列表动画"],
    code: `import { ToneAnimatedList, ToneAnimatedItem } from "@/components/ui/animated-list";

export function Example() {
  return (
    <ToneAnimatedList className="space-y-2">
      <ToneAnimatedItem key="1">button.tsx</ToneAnimatedItem>
      <ToneAnimatedItem key="2">dialog.tsx</ToneAnimatedItem>
    </ToneAnimatedList>
  );
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        descriptionZh: "由 ToneAnimatedItem 组成的子项列表。",
        descriptionEn: "Animated list children.",
      },
    ],
    renderDemo: (locale) => <AnimatedListDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-36 space-y-1">
        <div className="h-4 rounded border border-[var(--tone-primary)] bg-[var(--tone-bg-surface)]" />
        <div className="h-4 rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] opacity-80" />
        <div className="h-4 rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] opacity-55" />
      </div>
    ),
  },

  // ── Mobile & Desktop (7) ──
  {
    slug: "mobile-header",
    name: "Mobile Header",
    nameZh: "移动端导航栏",
    exportName: "ToneMobileHeader",
    category: "mobile",
    registryItem: "mobile",
    keywords: ["ios", "navbar", "back", "topbar", "移动端顶栏"],
    code: `import { ToneMobileHeader } from "@/components/tone/mobile";

export function Example() {
  return <ToneMobileHeader title="Settings" subtitle="Workspace" onBack={() => {}} />;
}`,
    props: [
      {
        name: "title",
        type: "React.ReactNode",
        descriptionZh: "导航栏居中或居左标题。",
        descriptionEn: "Header title.",
      },
      {
        name: "onBack",
        type: "() => void",
        descriptionZh: "传入后自动显示返回按钮。",
        descriptionEn: "Back button callback.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-sm overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <ToneMobileHeader
          title={locale === "zh" ? "项目设置" : "Settings"}
          subtitle="tonenote-web"
          onBack={() => {}}
          right={
            <ToneButton variant="ghost" size="sm">
              {locale === "zh" ? "完成" : "Done"}
            </ToneButton>
          }
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex h-10 w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-[11px]">
        <span className="text-[var(--tone-ink-muted)]">‹</span>
        <span className="font-semibold text-[var(--tone-ink)]">Settings</span>
        <span className="text-[var(--tone-ink-muted)]">Done</span>
      </div>
    ),
  },
  {
    slug: "bottom-tab-bar",
    name: "Bottom Tab Bar",
    nameZh: "底部标签栏",
    exportName: "ToneBottomTabBar",
    category: "mobile",
    registryItem: "mobile",
    keywords: ["tabbar", "mobile", "ios", "navigation", "底部导航"],
    code: `import { ToneBottomTabBar } from "@/components/tone/mobile";

export function Example() {
  const [active, setActive] = React.useState("home");
  return <ToneBottomTabBar position="static" activeId={active} onChange={setActive} items={items} />;
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneBottomTabItem>",
        descriptionZh: "底部 Tab 定义。",
        descriptionEn: "Tab items.",
      },
      {
        name: "variant",
        type: '"bar" | "floating"',
        defaultValue: '"bar"',
        descriptionZh: "贴底条或悬浮玻璃胶囊。",
        descriptionEn: "Docked bar or floating pill.",
      },
    ],
    renderDemo: (locale) => <BottomTabBarDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-44 items-center justify-around rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2 py-2 text-[var(--tone-ink-muted)]">
        <Home className="h-3.5 w-3.5 text-[var(--tone-ink)]" />
        <Compass className="h-3.5 w-3.5" />
        <MessageSquare className="h-3.5 w-3.5" />
        <User className="h-3.5 w-3.5" />
      </div>
    ),
  },
  {
    slug: "floating-dock",
    name: "Floating Dock",
    nameZh: "悬浮玻璃坞",
    exportName: "ToneFloatingDock",
    category: "mobile",
    registryItem: "mobile",
    keywords: ["dock", "ios26", "glass", "floating", "search", "悬浮坞"],
    code: `import { ToneFloatingDock } from "@/components/tone/mobile";

export function Example() {
  const [active, setActive] = React.useState("home");
  return <ToneFloatingDock activeId={active} onChange={setActive} searchable items={items} />;
}`,
    props: [
      {
        name: "searchable",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "附带可展开搜索胶囊。",
        descriptionEn: "Show expandable search capsule.",
      },
    ],
    renderDemo: (locale) => <FloatingDockDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-1.5 shadow-[var(--tone-shadow-sm)]">
        <Home className="h-3.5 w-3.5 text-[var(--tone-ink)]" />
        <Compass className="h-3.5 w-3.5 text-[var(--tone-ink-muted)]" />
        <span className="h-3 w-px bg-[var(--tone-border)]" />
        <Search className="h-3.5 w-3.5 text-[var(--tone-ink-muted)]" />
      </div>
    ),
  },
  {
    slug: "action-sheet",
    name: "Action Sheet",
    nameZh: "底部操作表",
    exportName: "ToneActionSheet",
    category: "mobile",
    registryItem: "mobile",
    keywords: ["ios", "sheet", "menu", "mobile", "底部菜单"],
    code: `import { ToneActionSheet } from "@/components/tone/mobile";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <ToneActionSheet
      open={open}
      onClose={() => setOpen(false)}
      title="File actions"
      actions={[{ id: "copy", label: "Copy link", onSelect: () => setOpen(false) }]}
    />
  );
}`,
    props: [
      {
        name: "actions",
        type: "ReadonlyArray<ToneActionSheetItem>",
        descriptionZh: "操作列表项。",
        descriptionEn: "Action items.",
      },
    ],
    renderDemo: (locale) => <ActionSheetDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-36 space-y-1 text-center text-[10px]">
        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] py-1 text-[var(--tone-ink)]">
          Copy · Delete
        </div>
        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] py-1 font-medium text-[var(--tone-ink-muted)]">
          Cancel
        </div>
      </div>
    ),
  },
  {
    slug: "swipe-row",
    name: "Swipe Row",
    nameZh: "滑动操作行",
    exportName: "ToneSwipeRow",
    category: "mobile",
    registryItem: "mobile",
    keywords: ["gesture", "swipe", "list", "delete", "左滑删除"],
    code: `import { ToneSwipeRow } from "@/components/tone/mobile";

export function Example() {
  return (
    <ToneSwipeRow actions={[{ id: "del", label: "Delete", tone: "destructive", onClick: () => {} }]}>
      <div className="p-3 text-xs">Swipe left</div>
    </ToneSwipeRow>
  );
}`,
    props: [
      {
        name: "actions",
        type: "ReadonlyArray<ToneSwipeAction>",
        descriptionZh: "滑出后展示的操作按钮。",
        descriptionEn: "Revealed swipe actions.",
      },
    ],
    renderDemo: (locale) => <SwipeRowDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex h-10 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] text-[10px]">
        <div className="flex flex-1 items-center bg-[var(--tone-bg-surface)] px-2.5 text-[var(--tone-ink)]">
          Item row
        </div>
        <div className="flex items-center bg-[var(--tone-danger)] px-2 text-white">Del</div>
      </div>
    ),
  },
  {
    slug: "pull-refresh",
    name: "Pull Refresh",
    nameZh: "下拉刷新",
    exportName: "TonePullRefresh",
    category: "mobile",
    registryItem: "mobile",
    keywords: ["pull", "refresh", "gesture", "mobile", "下拉刷新"],
    code: `import { TonePullRefresh } from "@/components/tone/mobile";

export function Example() {
  return (
    <TonePullRefresh onRefresh={async () => {}}>
      <div className="p-4 text-xs">Pull down to refresh</div>
    </TonePullRefresh>
  );
}`,
    props: [
      {
        name: "onRefresh",
        type: "() => Promise<void> | void",
        descriptionZh: "触发刷新时的异步回调。",
        descriptionEn: "Async refresh callback.",
      },
    ],
    renderDemo: (locale) => <PullRefreshDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex flex-col items-center gap-1 text-[10px] text-[var(--tone-ink-muted)]">
        <span>↓</span>
        <span>Pull to refresh</span>
      </div>
    ),
  },
  {
    slug: "desktop-titlebar",
    name: "Desktop Titlebar",
    nameZh: "桌面端标题栏",
    exportName: "ToneDesktopTitlebar",
    category: "mobile",
    registryItem: "mobile",
    keywords: ["electron", "tauri", "macos", "window", "titlebar", "桌面顶栏"],
    wideStage: true,
    code: `import { ToneDesktopTitlebar } from "@/components/tone/mobile";

export function Example() {
  return (
    <ToneDesktopTitlebar
      title="Tone Studio"
      subtitle="main"
      searchPlaceholder="Search files..."
      searchShortcut="⌘P"
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "string",
        descriptionZh: "窗口主标题。",
        descriptionEn: "Window title.",
      },
      {
        name: "searchPlaceholder",
        type: "string",
        descriptionZh: "居中搜索框占位文案。",
        descriptionEn: "Center search placeholder.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-2xl overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <ToneDesktopTitlebar
          title="Tone Studio"
          subtitle="main"
          searchPlaceholder={locale === "zh" ? "搜索文件或命令..." : "Search files or commands..."}
          searchShortcut="⌘P"
          onSearchClick={() => {}}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex h-9 w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5">
        <div className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
        </div>
        <span className="h-4 w-20 rounded bg-[var(--tone-bg-subtle)]" />
      </div>
    ),
  },
];
