import { Filter, Package, PanelRightOpen, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  ChakraAlert,
  ChakraBadge,
  ChakraButton,
  ChakraCard,
  ChakraDrawer,
  ChakraPopover,
  ChakraSwitch,
  KinetixMark,
  type ChakraTone,
} from "../primitives";

type ReleaseChannel = "all" | "stable" | "beta" | "canary";

interface ComponentPackage {
  id: string;
  name: string;
  category: string;
  version: string;
  channel: Exclude<ReleaseChannel, "all">;
  bundleKb: string;
  downloads: string;
  autoSync: boolean;
  changelog: { zh: string; en: string };
  snippetCmd: string;
}

const PACKAGES: ComponentPackage[] = [
  {
    id: "drawer",
    name: "Drawer",
    category: "Overlay",
    version: "3.12.4",
    channel: "stable",
    bundleKb: "3.8 kB",
    downloads: "148k/wk",
    autoSync: true,
    changelog: {
      zh: "支持嵌套抽屉平滑缩放偏移，优化移动端手势滑动阻尼与焦点返回时机。",
      en: "Added nested drawer stack scaling and refined touch drag dismissal with focus restoration.",
    },
    snippetCmd: "npx @kinetix-ui/cli snippet add drawer",
  },
  {
    id: "popover",
    name: "Popover",
    category: "Overlay",
    version: "3.12.4",
    channel: "stable",
    bundleKb: "2.9 kB",
    downloads: "132k/wk",
    autoSync: true,
    changelog: {
      zh: "基于 Floating UI 自动处理边缘碰撞翻转，支持自定义箭头尺寸与延时悬停触发。",
      en: "Automatic viewport collision flipping via Floating UI with optional arrow sizing and hover delay.",
    },
    snippetCmd: "npx @kinetix-ui/cli snippet add popover",
  },
  {
    id: "combobox",
    name: "Combobox",
    category: "Forms",
    version: "3.13.0-beta.2",
    channel: "beta",
    bundleKb: "5.1 kB",
    downloads: "64k/wk",
    autoSync: false,
    changelog: {
      zh: "新增异步远程搜索防抖钩子、多选标签删除键盘回退及虚拟滚动万级列表支持。",
      en: "Added async remote search debouncing, multi-select tag backspace removal, and virtualized lists.",
    },
    snippetCmd: "npx @kinetix-ui/cli snippet add combobox@beta",
  },
  {
    id: "segmented",
    name: "SegmentedControl",
    category: "Navigation",
    version: "3.12.2",
    channel: "stable",
    bundleKb: "1.6 kB",
    downloads: "98k/wk",
    autoSync: true,
    changelog: {
      zh: "滑块指示器改用硬件加速 transform 过渡，并支持双向 RTL 布局镜像。",
      en: "Hardware-accelerated thumb indicator transitions with full RTL layout mirroring.",
    },
    snippetCmd: "npx @kinetix-ui/cli snippet add segmented-control",
  },
  {
    id: "color-picker",
    name: "ColorPicker",
    category: "Forms",
    version: "3.14.0-canary.1",
    channel: "canary",
    bundleKb: "6.4 kB",
    downloads: "19k/wk",
    autoSync: false,
    changelog: {
      zh: "实验性 OKLCH 与 HSB 双色域拾色面板，支持 EyeDropper 屏幕吸管 API。",
      en: "Experimental OKLCH and HSB spectrum picker with native browser EyeDropper support.",
    },
    snippetCmd: "npx @kinetix-ui/cli snippet add color-picker@canary",
  },
];

function channelTone(ch: Exclude<ReleaseChannel, "all">): ChakraTone {
  if (ch === "stable") return "success";
  if (ch === "beta") return "cyan";
  return "purple";
}

export default function ChakraWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [channel, setChannel] = React.useState<ReleaseChannel>("all");
  const [popoverOpen, setPopoverOpen] = React.useState(false);
  const [onlyAutoSync, setOnlyAutoSync] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string>("drawer");
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [syncedMap, setSyncedMap] = React.useState<Record<string, boolean>>({
    drawer: true,
    popover: true,
    combobox: false,
    segmented: true,
    "color-picker": false,
  });

  const filtered = PACKAGES.filter((p) => {
    const okCh = channel === "all" || p.channel === channel;
    const okSync = !onlyAutoSync || Boolean(syncedMap[p.id]);
    const q = query.trim().toLowerCase();
    const okQ =
      q.length === 0 ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.version.toLowerCase().includes(q);
    return okCh && okSync && okQ;
  });

  const active = filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? null;

  const resetAll = () => {
    setQuery("");
    setChannel("all");
    setOnlyAutoSync(false);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--chk-bg-canvas)",
        color: "var(--chk-ink)",
        fontFamily: "var(--chk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <KinetixMark className="h-7 w-7" />
            <div>
              <h1 className="text-lg font-bold tracking-[-0.025em] sm:text-xl">
                {isZh ? "Kinetix 组件包发布工作台" : "Kinetix Component Release Studio"}
              </h1>
              <p style={{ color: "var(--chk-ink-muted)" }} className="text-xs">
                {isZh
                  ? "按发布通道筛选组件包，点击任意行在右侧滑出抽屉检查更新日志与 CLI 同步命令。"
                  : "Filter component packages by release channel and inspect changelogs in the slide-over Drawer."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ChakraPopover
              open={popoverOpen}
              onOpenChange={setPopoverOpen}
              trigger={
                <ChakraButton variant="outline" size="sm" onClick={() => setPopoverOpen((v) => !v)}>
                  <Filter size={13} />
                  <span>{isZh ? "高级筛选" : "Filters"}</span>
                </ChakraButton>
              }
              title={isZh ? "工作区筛选条件" : "Workspace Filters"}
            >
              <div className="space-y-3">
                <ChakraSwitch
                  checked={onlyAutoSync}
                  onChange={setOnlyAutoSync}
                  label={isZh ? "仅显示已开启自动同步" : "Auto-sync enabled only"}
                />
                <ChakraButton
                  variant="subtle"
                  size="xs"
                  className="w-full"
                  onClick={() => setPopoverOpen(false)}
                >
                  {isZh ? "应用" : "Done"}
                </ChakraButton>
              </div>
            </ChakraPopover>

            {active && (
              <ChakraButton variant="solid" size="sm" onClick={() => setDrawerOpen(true)}>
                <PanelRightOpen size={13} />
                <span>{isZh ? "在抽屉中检查" : "Inspect in Drawer"}</span>
              </ChakraButton>
            )}
          </div>
        </header>

        {/* Search + Channel Tabs */}
        <ChakraCard>
          <div className="flex flex-col gap-3 p-3.5 md:flex-row md:items-center md:justify-between">
            <div
              style={{
                backgroundColor: "var(--chk-bg-surface)",
                borderColor: "var(--chk-border-strong)",
                borderRadius: "var(--chk-radius-sm)",
              }}
              className="chk-focus flex h-9 flex-1 items-center gap-2 border px-2.5 md:max-w-sm"
            >
              <Search size={14} style={{ color: "var(--chk-ink-muted)" }} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "搜索组件名、分类或版本…" : "Search package, category, or version…"
                }
                aria-label={isZh ? "搜索组件包" : "Search packages"}
                className="w-full min-w-0 bg-transparent text-xs outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(["all", "stable", "beta", "canary"] as const).map((ch) => {
                const sel = channel === ch;
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannel(ch)}
                    style={{
                      backgroundColor: sel ? "var(--chk-primary-soft)" : "var(--chk-bg-subtle)",
                      borderColor: sel ? "var(--chk-primary-border)" : "transparent",
                      color: sel ? "var(--chk-primary-ink)" : "var(--chk-ink-secondary)",
                      borderRadius: "var(--chk-radius-sm)",
                    }}
                    className="chk-ctrl chk-focus cursor-pointer border px-2.5 py-1 text-xs font-semibold capitalize"
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>
        </ChakraCard>

        {/* Package Table */}
        <ChakraCard
          title={isZh ? "组件与代码片段清单" : "Component Package Registry"}
          action={
            <ChakraBadge variant="subtle" tone="teal">
              {filtered.length} / {PACKAGES.length}
            </ChakraBadge>
          }
        >
          {filtered.length === 0 ? (
            <div className="space-y-3 p-5">
              <ChakraAlert tone="warning" title={isZh ? "没有匹配的组件包" : "No packages found"}>
                {isZh
                  ? "请清空关键字或放宽通道筛选条件。"
                  : "Clear your search query or channel filters to restore the package list."}
              </ChakraAlert>
              <ChakraButton variant="subtle" size="sm" onClick={resetAll}>
                <RotateCcw size={13} />
                <span>{isZh ? "清空筛选" : "Clear Filters"}</span>
              </ChakraButton>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--chk-bg-subtle)",
                      borderColor: "var(--chk-border)",
                      color: "var(--chk-ink-muted)",
                    }}
                    className="border-b text-[11px] font-semibold"
                  >
                    <th className="px-4 py-2.5">{isZh ? "组件包" : "Package"}</th>
                    <th className="px-4 py-2.5">{isZh ? "版本与通道" : "Release"}</th>
                    <th className="px-4 py-2.5">{isZh ? "体积" : "Gzip Size"}</th>
                    <th className="px-4 py-2.5">{isZh ? "周下载量" : "Weekly DLs"}</th>
                    <th className="px-4 py-2.5 text-right">{isZh ? "操作" : "Action"}</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((pkg) => {
                    const sel = active?.id === pkg.id;
                    return (
                      <tr
                        key={pkg.id}
                        onClick={() => setSelectedId(pkg.id)}
                        style={{
                          backgroundColor: sel ? "var(--chk-primary-soft)" : "transparent",
                          borderColor: "var(--chk-border)",
                        }}
                        className="chk-ctrl cursor-pointer border-b last:border-b-0"
                      >
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center gap-2 font-semibold">
                            <Package size={14} style={{ color: "var(--chk-primary-ink)" }} />
                            <span>{pkg.name}</span>
                          </div>
                          <div style={{ color: "var(--chk-ink-muted)" }} className="text-[11px]">
                            {pkg.category}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span
                              style={{ fontFamily: "var(--chk-font-mono)" }}
                              className="font-semibold"
                            >
                              v{pkg.version}
                            </span>
                            <ChakraBadge variant="subtle" tone={channelTone(pkg.channel)} dot>
                              {pkg.channel}
                            </ChakraBadge>
                          </div>
                        </td>
                        <td
                          style={{ fontFamily: "var(--chk-font-mono)" }}
                          className="chk-tabular px-4 py-3 whitespace-nowrap"
                        >
                          {pkg.bundleKb}
                        </td>
                        <td
                          style={{ fontFamily: "var(--chk-font-mono)" }}
                          className="chk-tabular px-4 py-3 whitespace-nowrap"
                        >
                          {pkg.downloads}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <ChakraButton
                            variant={sel ? "solid" : "outline"}
                            size="xs"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedId(pkg.id);
                              setDrawerOpen(true);
                            }}
                          >
                            {isZh ? "查看抽屉" : "Inspect"}
                          </ChakraButton>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </ChakraCard>
      </div>

      {/* Signature Slide-Over Package Inspector Drawer */}
      <ChakraDrawer
        open={drawerOpen && Boolean(active)}
        onClose={() => setDrawerOpen(false)}
        title={active ? `${active.name} · v${active.version}` : ""}
        subtitle={active ? `${active.category} · ${active.bundleKb} gzip` : undefined}
      >
        {active && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <ChakraBadge variant="subtle" tone={channelTone(active.channel)} dot>
                {active.channel}
              </ChakraBadge>
              <ChakraBadge variant="outline" tone="neutral">
                {active.downloads}
              </ChakraBadge>
            </div>

            <ChakraAlert tone="teal" title={isZh ? "版本变更摘要" : "Release Highlights"}>
              {active.changelog[locale]}
            </ChakraAlert>

            <div className="space-y-1.5">
              <div style={{ color: "var(--chk-ink-muted)" }} className="text-[11px] font-semibold">
                {isZh ? "CLI 同步命令" : "CLI Snippet Sync"}
              </div>
              <div
                style={{
                  backgroundColor: "var(--chk-bg-subtle)",
                  borderColor: "var(--chk-border)",
                  borderRadius: "var(--chk-radius-sm)",
                  fontFamily: "var(--chk-font-mono)",
                }}
                className="overflow-x-auto border px-3 py-2 text-xs"
              >
                {active.snippetCmd}
              </div>
            </div>

            <div style={{ borderColor: "var(--chk-border)" }} className="border-t pt-3">
              <ChakraSwitch
                checked={Boolean(syncedMap[active.id])}
                onChange={(v) => setSyncedMap((prev) => ({ ...prev, [active.id]: v }))}
                label={isZh ? "随主版本自动同步代码片段" : "Auto-sync snippet on minor releases"}
              />
            </div>
          </div>
        )}
      </ChakraDrawer>
    </div>
  );
}
