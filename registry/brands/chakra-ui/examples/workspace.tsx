import {
  Check,
  Filter,
  PanelRightOpen,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  ChakraAlert,
  ChakraBadge,
  ChakraButton,
  ChakraCard,
  ChakraDrawer,
  ChakraKbd,
  ChakraPopover,
  ChakraSegmented,
  type ChakraTone,
  KinetixMark,
} from "../primitives";

type RecipeStatus = "stable" | "aria-audit" | "beta";

interface ComponentRecipeRow {
  id: string;
  name: string;
  arkMachine: string;
  variants: string[];
  gzip: string;
  status: RecipeStatus;
  ariaRole: string;
  summary: { zh: string; en: string };
  snippet: string;
}

const INITIAL_RECIPES: ComponentRecipeRow[] = [
  {
    id: "rcp-drawer",
    name: "Drawer",
    arkMachine: "@ark-ui/dialog",
    variants: ["solid", "surface", "outline"],
    gzip: "3.4 kB",
    status: "stable",
    ariaRole: 'role="dialog" aria-modal="true"',
    summary: {
      zh: "无障碍侧边抽屉面板，提供焦点锁定、Esc 关闭、屏幕阅读器标题关联与滚动锁保护。",
      en: "Accessible slide-over drawer with focus trap, Escape dismissal, labelled dialog semantics, and scroll lock.",
    },
    snippet: "defineSlotRecipe({ slots: ['backdrop', 'positioner', 'content', 'header', 'body'] })",
  },
  {
    id: "rcp-popover",
    name: "Popover",
    arkMachine: "@ark-ui/popover",
    variants: ["surface", "subtle", "outline"],
    gzip: "3.1 kB",
    status: "stable",
    ariaRole: 'aria-expanded="true" aria-haspopup="dialog"',
    summary: {
      zh: "锚定式交互浮层，自动计算视口碰撞边界，在 390px 移动端亦防止内容溢出裁切。",
      en: "Anchored floating popover with viewport collision guards keeping 390px viewports overflow-safe.",
    },
    snippet: "defineSlotRecipe({ slots: ['trigger', 'positioner', 'content', 'arrow', 'title'] })",
  },
  {
    id: "rcp-button",
    name: "Button",
    arkMachine: "Native + FocusRing",
    variants: ["solid", "subtle", "surface", "outline", "ghost"],
    gzip: "1.4 kB",
    status: "stable",
    ariaRole: "aria-busy / :focus-visible",
    summary: {
      zh: "支持 solid/subtle/surface/outline 四态组合变体，亮暗双极均校准至 WCAG 2.1 AA+。",
      en: "Composable solid/subtle/surface/outline button recipe calibrated to WCAG 2.1 AA+ across light & dark.",
    },
    snippet: "defineRecipe({ variants: { variant: { solid, subtle, surface, outline } } })",
  },
  {
    id: "rcp-field",
    name: "Field",
    arkMachine: "@ark-ui/field",
    variants: ["outline", "subtle"],
    gzip: "1.8 kB",
    status: "aria-audit",
    ariaRole: 'aria-invalid="true" role="alert"',
    summary: {
      zh: "自动绑定输入框、辅助提示与错误告警文本的 ID 引用，减少手写无障碍样板代码。",
      en: 'Automatically wires input IDs with helper descriptions and inline role="alert" error messages.',
    },
    snippet: "defineSlotRecipe({ slots: ['root', 'label', 'helperText', 'errorText'] })",
  },
  {
    id: "rcp-combobox",
    name: "Combobox",
    arkMachine: "@ark-ui/combobox",
    variants: ["surface", "outline"],
    gzip: "4.6 kB",
    status: "beta",
    ariaRole: 'role="combobox" aria-activedescendant',
    summary: {
      zh: "支持异步检索、键盘上下导航与高亮匹配的可组合选择器状态机。",
      en: "Composable searchable combobox with roving keyboard highlight and async option filtering.",
    },
    snippet: "defineSlotRecipe({ slots: ['control', 'input', 'trigger', 'content', 'item'] })",
  },
];

function statusTone(status: RecipeStatus): ChakraTone {
  if (status === "stable") return "success";
  if (status === "aria-audit") return "cyan";
  return "warning";
}

export default function ChakraWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | RecipeStatus>("all");
  const [selectedId, setSelectedId] = React.useState<string>("rcp-drawer");
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [filterPopoverOpen, setFilterPopoverOpen] = React.useState(false);
  const [requireFocusRingOnly, setRequireFocusRingOnly] = React.useState(false);
  const [verifiedIds, setVerifiedIds] = React.useState<string[]>(["rcp-drawer", "rcp-button"]);

  const filtered = INITIAL_RECIPES.filter((row) => {
    const matchesStatus = statusFilter === "all" || row.status === statusFilter;
    const matchesQ =
      !query.trim() ||
      row.name.toLowerCase().includes(query.toLowerCase()) ||
      row.arkMachine.toLowerCase().includes(query.toLowerCase()) ||
      row.summary.zh.includes(query) ||
      row.summary.en.toLowerCase().includes(query.toLowerCase());
    const matchesFocus = !requireFocusRingOnly || row.status === "stable";
    return matchesStatus && matchesQ && matchesFocus;
  });

  const selected = INITIAL_RECIPES.find((r) => r.id === selectedId) ?? INITIAL_RECIPES[0];

  const statusLabel = (status: RecipeStatus) => {
    if (status === "stable") return isZh ? "已稳定" : "Stable";
    if (status === "aria-audit") return isZh ? "ARIA 审计中" : "ARIA Audit";
    return "Beta";
  };

  const toggleVerified = (id: string) => {
    setVerifiedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setQuery("");
    setStatusFilter("all");
    setRequireFocusRingOnly(false);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--chk-bg-canvas)",
        color: "var(--chk-ink)",
        fontFamily: "var(--chk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Workbench Bar */}
      <header
        style={{
          backgroundColor: "var(--chk-bg-surface)",
          borderColor: "var(--chk-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <KinetixMark className="h-6 w-6" />
            <span className="truncate text-sm font-bold">
              {isZh ? "Ark 抽屉与 Recipe 无障碍工作台" : "Ark Drawer & Recipe Workbench"}
            </span>
            <ChakraBadge tone="teal" variant="surface">
              {verifiedIds.length}/{INITIAL_RECIPES.length} {isZh ? "已验收" : "Verified"}
            </ChakraBadge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ChakraPopover
              open={filterPopoverOpen}
              onOpenChange={setFilterPopoverOpen}
              triggerLabel={isZh ? "无障碍筛选项" : "A11y Filters"}
              triggerVariant="outline"
              title={isZh ? "状态机与审计过滤" : "State Machine Filters"}
            >
              <div className="space-y-3 text-xs">
                <label className="flex cursor-pointer items-center justify-between gap-2">
                  <span style={{ color: "var(--chk-ink-secondary)" }}>
                    {isZh ? "仅显示稳定版组件" : "Stable primitives only"}
                  </span>
                  <input
                    type="checkbox"
                    checked={requireFocusRingOnly}
                    onChange={(e) => setRequireFocusRingOnly(e.target.checked)}
                    className="h-4 w-4 accent-[var(--chk-primary)]"
                  />
                </label>
                <div className="flex items-center justify-between pt-1">
                  <ChakraButton size="xs" variant="ghost" onClick={resetFilters}>
                    <RotateCcw size={12} />
                    <span>{isZh ? "重置" : "Reset"}</span>
                  </ChakraButton>
                  <ChakraButton
                    size="xs"
                    variant="solid"
                    onClick={() => setFilterPopoverOpen(false)}
                  >
                    <span>{isZh ? "应用" : "Apply"}</span>
                  </ChakraButton>
                </div>
              </div>
            </ChakraPopover>
            <ChakraButton variant="solid" size="sm" onClick={() => setDrawerOpen(true)}>
              <PanelRightOpen size={14} />
              <span>{isZh ? "打开抽屉检查器" : "Open Drawer"}</span>
            </ChakraButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* Search & Status Toolbar */}
        <ChakraCard className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative min-w-0 flex-1 sm:max-w-sm">
              <Search
                size={14}
                style={{ color: "var(--chk-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "搜索组件、Ark 状态机或 ARIA 属性..." : "Search recipes, Ark machines..."
                }
                aria-label={isZh ? "搜索组件 Recipe" : "Search component recipes"}
                style={{
                  backgroundColor: "var(--chk-bg-canvas)",
                  color: "var(--chk-ink)",
                  borderColor: "var(--chk-border-strong)",
                  borderRadius: "var(--chk-radius-sm)",
                }}
                className="chk-ctrl chk-focus w-full border py-1.5 pr-3 pl-8 text-xs sm:text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Filter size={13} style={{ color: "var(--chk-ink-muted)" }} />
              <ChakraSegmented
                ariaLabel="Filter recipes by status"
                value={statusFilter}
                onChange={setStatusFilter}
                options={[
                  { value: "all", label: isZh ? "全部" : "All" },
                  { value: "stable", label: isZh ? "已稳定" : "Stable" },
                  { value: "aria-audit", label: "ARIA" },
                  { value: "beta", label: "Beta" },
                ]}
              />
            </div>
          </div>
        </ChakraCard>

        {/* Main Split Layout: Inventory Table + Live Inline Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ChakraCard variant="elevated" className="overflow-hidden lg:col-span-8">
            <div
              style={{ borderColor: "var(--chk-border)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
            >
              <span className="text-xs font-bold">
                {isZh ? "组合式 Recipe 清单" : "Composable Recipe Registry"}
              </span>
              <span
                style={{ color: "var(--chk-ink-muted)" }}
                className="chk-tabular font-mono text-xs"
              >
                {filtered.length} {isZh ? "项匹配" : "matches"}
              </span>
            </div>

            {filtered.length === 0 ? (
              <div className="space-y-3 p-8 text-center">
                <p style={{ color: "var(--chk-ink-secondary)" }} className="text-sm font-medium">
                  {isZh
                    ? "未找到符合当前筛选条件的组件 Recipe。"
                    : "No component recipes match your filters."}
                </p>
                <ChakraButton variant="surface" size="sm" onClick={resetFilters}>
                  <RotateCcw size={13} />
                  <span>{isZh ? "一键重置筛选" : "Reset All Filters"}</span>
                </ChakraButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--chk-bg-subtle)",
                        borderColor: "var(--chk-border)",
                        color: "var(--chk-ink-muted)",
                      }}
                      className="border-b font-semibold"
                    >
                      <th className="px-4 py-2.5">{isZh ? "组件" : "Component"}</th>
                      <th className="px-4 py-2.5">{isZh ? "Ark 状态机" : "Ark Machine"}</th>
                      <th className="px-4 py-2.5">{isZh ? "变体" : "Variants"}</th>
                      <th className="px-4 py-2.5">{isZh ? "体积" : "Gzip"}</th>
                      <th className="px-4 py-2.5">{isZh ? "状态" : "Status"}</th>
                      <th className="px-4 py-2.5 text-right">{isZh ? "操作" : "Action"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => {
                      const active = row.id === selected.id;
                      const isVerified = verifiedIds.includes(row.id);
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          style={{
                            borderColor: "var(--chk-border)",
                            backgroundColor: active ? "var(--chk-primary-soft)" : "transparent",
                          }}
                          className="chk-ctrl cursor-pointer border-b last:border-b-0"
                        >
                          <td className="px-4 py-3 font-semibold">
                            <div className="flex items-center gap-1.5">
                              <span>{row.name}</span>
                              {isVerified && (
                                <ShieldCheck
                                  size={13}
                                  style={{ color: "var(--chk-success-ink)" }}
                                />
                              )}
                            </div>
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--chk-font-mono)",
                              color: "var(--chk-ink-secondary)",
                            }}
                            className="px-4 py-3"
                          >
                            {row.arkMachine}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap gap-1">
                              {row.variants.slice(0, 3).map((v) => (
                                <ChakraBadge key={v} tone="neutral" variant="outline">
                                  {v}
                                </ChakraBadge>
                              ))}
                            </div>
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--chk-font-mono)",
                              color: "var(--chk-ink-muted)",
                            }}
                            className="chk-tabular px-4 py-3"
                          >
                            {row.gzip}
                          </td>
                          <td className="px-4 py-3">
                            <ChakraBadge tone={statusTone(row.status)} variant="subtle">
                              {statusLabel(row.status)}
                            </ChakraBadge>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <ChakraButton
                              size="xs"
                              variant="surface"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedId(row.id);
                                setDrawerOpen(true);
                              }}
                            >
                              <span>{isZh ? "抽屉详情" : "Drawer"}</span>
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

          {/* Right Quick Summary Card */}
          <ChakraCard variant="elevated" className="space-y-4 p-5 lg:col-span-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold">{selected.name}</h2>
                  <ChakraBadge tone={statusTone(selected.status)} variant="surface">
                    {statusLabel(selected.status)}
                  </ChakraBadge>
                </div>
                <p
                  style={{ color: "var(--chk-ink-muted)", fontFamily: "var(--chk-font-mono)" }}
                  className="mt-0.5 text-xs"
                >
                  {selected.arkMachine}
                </p>
              </div>
              <ChakraKbd>{selected.gzip}</ChakraKbd>
            </div>

            <p style={{ color: "var(--chk-ink-secondary)" }} className="text-xs leading-relaxed">
              {isZh ? selected.summary.zh : selected.summary.en}
            </p>

            <div
              style={{
                backgroundColor: "var(--chk-bg-subtle)",
                borderColor: "var(--chk-border)",
                borderRadius: "var(--chk-radius-md)",
              }}
              className="space-y-2 border p-3 text-xs"
            >
              <div style={{ color: "var(--chk-ink-muted)" }} className="font-mono text-[11px]">
                WAI-ARIA Semantics
              </div>
              <code
                style={{ fontFamily: "var(--chk-font-mono)", color: "var(--chk-primary-ink)" }}
                className="block font-semibold break-all"
              >
                {selected.ariaRole}
              </code>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <ChakraButton variant="solid" size="sm" onClick={() => setDrawerOpen(true)}>
                <PanelRightOpen size={14} />
                <span>{isZh ? "在抽屉中展开完整规范" : "Inspect in Drawer"}</span>
              </ChakraButton>
              <ChakraButton
                variant={verifiedIds.includes(selected.id) ? "subtle" : "outline"}
                size="sm"
                onClick={() => toggleVerified(selected.id)}
              >
                <Check size={14} />
                <span>
                  {verifiedIds.includes(selected.id)
                    ? isZh
                      ? "已通过 A11y 验收"
                      : "A11y Verified"
                    : isZh
                      ? "标记通过验收"
                      : "Mark Verified"}
                </span>
              </ChakraButton>
            </div>
          </ChakraCard>
        </div>
      </main>

      {/* Slide-Over Accessible Recipe Drawer */}
      <ChakraDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={`${selected.name} · ${isZh ? "无障碍 Recipe 规范" : "Accessible Recipe Spec"}`}
        subtitle={`${selected.arkMachine} · ${selected.gzip}`}
        footer={
          <>
            <ChakraButton variant="outline" size="sm" onClick={() => setDrawerOpen(false)}>
              <span>{isZh ? "关闭抽屉" : "Close"}</span>
            </ChakraButton>
            <ChakraButton
              variant="solid"
              size="sm"
              onClick={() => {
                toggleVerified(selected.id);
                setDrawerOpen(false);
              }}
            >
              <Sparkles size={13} />
              <span>
                {verifiedIds.includes(selected.id)
                  ? isZh
                    ? "取消验收标记"
                    : "Unmark Verified"
                  : isZh
                    ? "通过并关闭"
                    : "Approve & Close"}
              </span>
            </ChakraButton>
          </>
        }
      >
        <div className="space-y-4">
          <ChakraAlert tone="teal" title={isZh ? "语义状态机合约" : "Semantic State Machine"}>
            {isZh ? selected.summary.zh : selected.summary.en}
          </ChakraAlert>

          <div className="space-y-2">
            <div style={{ color: "var(--chk-ink-muted)" }} className="text-xs font-semibold">
              {isZh ? "支持的组合式变体" : "Supported Recipe Variants"}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selected.variants.map((variant) => (
                <ChakraBadge key={variant} tone="teal" variant="surface">
                  {variant}
                </ChakraBadge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div style={{ color: "var(--chk-ink-muted)" }} className="text-xs font-semibold">
              defineSlotRecipe
            </div>
            <pre
              style={{
                backgroundColor: "var(--chk-bg-subtle)",
                borderColor: "var(--chk-border)",
                borderRadius: "var(--chk-radius-md)",
                fontFamily: "var(--chk-font-mono)",
              }}
              className="overflow-x-auto border p-3 text-xs leading-relaxed whitespace-pre-wrap"
            >
              {selected.snippet}
            </pre>
          </div>
        </div>
      </ChakraDrawer>
    </div>
  );
}
