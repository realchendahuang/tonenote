import {
  CheckCircle2,
  Filter,
  Layers,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  CORE_ROLE_LABELS,
  DSY_ROLE_TOKENS,
  DsyBadge,
  DsyButton,
  DsyCard,
  DsyIcon,
  DsyRoleSwitcher,
  DsyToggle,
  PetalMark,
  type DsyCoreRole,
  type DsyRole,
} from "../primitives";

interface ComponentCatalogItem {
  id: string;
  name: { zh: string; en: string };
  classHint: string;
  group: "actions" | "inputs" | "mockups" | "display";
  defaultRole: DsyRole;
  contrastPair: string;
  ratio: string;
}

const CATALOG_ITEMS: ComponentCatalogItem[] = [
  {
    id: "btn-primary",
    name: { zh: "语义实心按钮", en: "Semantic Action Button" },
    classHint: "btn btn-primary",
    group: "actions",
    defaultRole: "primary",
    contrastPair: "--dsy-ink-on-primary / --dsy-primary",
    ratio: "6.46:1 L · 5.85:1 D",
  },
  {
    id: "toggle-secondary",
    name: { zh: "厚实触感切换开关", en: "Tactile Role Toggle" },
    classHint: "toggle toggle-secondary",
    group: "inputs",
    defaultRole: "secondary",
    contrastPair: "--dsy-ink-on-secondary / --dsy-secondary",
    ratio: "5.45:1 L · 6.95:1 D",
  },
  {
    id: "badge-accent",
    name: { zh: "薄荷青柔底状态徽章", en: "Aqua-Mint Soft Badge" },
    classHint: "badge badge-accent badge-soft",
    group: "display",
    defaultRole: "accent",
    contrastPair: "--dsy-accent-ink / --dsy-accent-soft",
    ratio: "5.67:1 L · 7.65:1 D",
  },
  {
    id: "mockup-code",
    name: { zh: "终端代码样机框", en: "Terminal Code Mockup" },
    classHint: "mockup-code bg-neutral",
    group: "mockups",
    defaultRole: "neutral",
    contrastPair: "--dsy-ink-code / --dsy-surface-code",
    ratio: "13.5:1 L · 16.2:1 D",
  },
  {
    id: "mockup-window",
    name: { zh: "浏览器窗口样机", en: "Browser Window Mockup" },
    classHint: "mockup-window bg-base-100",
    group: "mockups",
    defaultRole: "info",
    contrastPair: "--dsy-ink / --dsy-base-100",
    ratio: "16.88:1 L · 13.85:1 D",
  },
  {
    id: "chat-bubble",
    name: { zh: "双向语义对话气泡", en: "Semantic Chat Bubble" },
    classHint: "chat-bubble chat-bubble-primary",
    group: "display",
    defaultRole: "success",
    contrastPair: "--dsy-ink-on-success / --dsy-success",
    ratio: "5.39:1 L · 9.24:1 D",
  },
];

type RadiusPreset = "playful" | "balanced" | "sharp";

const RADIUS_PRESETS: Record<RadiusPreset, { zh: string; en: string; box: string; field: string }> =
  {
    playful: { zh: "圆润 16px", en: "Playful 16px", box: "16px", field: "12px" },
    balanced: { zh: "标准 12px", en: "Balanced 12px", box: "12px", field: "8px" },
    sharp: { zh: "利落 4px", en: "Sharp 4px", box: "4px", field: "4px" },
  };

export default function DaisyUiWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeRole, setActiveRole] = React.useState<DsyCoreRole>("primary");
  const [radiusPreset, setRadiusPreset] = React.useState<RadiusPreset>("balanced");
  const [groupFilter, setGroupFilter] = React.useState<"all" | ComponentCatalogItem["group"]>(
    "all"
  );
  const [query, setQuery] = React.useState("");
  const [softMode, setSoftMode] = React.useState(false);
  const [simulateDisabled, setSimulateDisabled] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string>("btn-primary");

  const radius = RADIUS_PRESETS[radiusPreset];
  const roleMeta = CORE_ROLE_LABELS[activeRole];

  const filtered = CATALOG_ITEMS.filter((item) => {
    const matchesGroup = groupFilter === "all" || item.group === groupFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.zh.toLowerCase().includes(q) ||
      item.name.en.toLowerCase().includes(q) ||
      item.classHint.toLowerCase().includes(q);
    return matchesGroup && matchesQuery;
  });

  const selectedItem =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? CATALOG_ITEMS[0];

  const handleResetFilters = () => {
    setGroupFilter("all");
    setQuery("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dsy-bg)",
        color: "var(--dsy-ink)",
        fontFamily: "var(--dsy-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Workbench Toolbar */}
        <header
          style={{
            backgroundColor: "var(--dsy-base-100)",
            borderColor: "var(--dsy-border)",
            borderRadius: radius.box,
            boxShadow: "var(--dsy-shadow-card)",
          }}
          className="flex flex-col gap-4 border p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex min-w-0 items-center gap-3">
            <PetalMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[18px] font-extrabold tracking-[-0.02em]">
                  {isZh ? "语义主题与组件工坊" : "Semantic Theme & Component Workbench"}
                </h1>
                <DsyBadge tone={activeRole} variant="solid" mono>
                  {radius.box} / {radius.field}
                </DsyBadge>
              </div>
              <p style={{ color: "var(--dsy-ink-muted)" }} className="text-[12.5px]">
                {isZh
                  ? "调节焦点语义角色、圆角比例与组件状态，即时检视令牌对比度账本。"
                  : "Tune active semantic role, modular corner scale, and interactive states alongside the live contrast table."}
              </p>
            </div>
          </div>

          <DsyRoleSwitcher value={activeRole} onChange={setActiveRole} locale={locale} />
        </header>

        {/* Main Split Layout */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Controls & Live Preview Stage */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <DsyCard
              radiusOverride={radius.box}
              eyebrow={isZh ? "圆角与状态控制台" : "RADIUS & STATE CONTROLS"}
              title={isZh ? "实时主题变量调节" : "Live Theme Variable Controls"}
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <div
                    style={{ color: "var(--dsy-ink-muted)", fontFamily: "var(--dsy-font-mono)" }}
                    className="flex items-center gap-1.5 text-[11px] font-semibold uppercase"
                  >
                    <DsyIcon icon={SlidersHorizontal} size="xs" />
                    <span>
                      {isZh ? "圆角尺度 (radius-box / field)" : "CORNER SCALE (box / field)"}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(["playful", "balanced", "sharp"] as const).map((presetKey) => {
                      const active = radiusPreset === presetKey;
                      const preset = RADIUS_PRESETS[presetKey];
                      return (
                        <button
                          key={presetKey}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setRadiusPreset(presetKey)}
                          style={{
                            borderRadius: preset.field,
                            backgroundColor: active
                              ? DSY_ROLE_TOKENS[activeRole].solid
                              : "var(--dsy-base-200)",
                            color: active
                              ? DSY_ROLE_TOKENS[activeRole].on
                              : "var(--dsy-ink-secondary)",
                            borderColor: active ? "transparent" : "var(--dsy-border)",
                          }}
                          className="dsy-ctrl dsy-press dsy-focus h-9 cursor-pointer border px-2 text-[12px] font-semibold"
                        >
                          {isZh ? preset.zh : preset.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{ borderColor: "var(--dsy-divider)" }}
                  className="space-y-3 border-t pt-4"
                >
                  <DsyToggle
                    checked={softMode}
                    onChange={setSoftMode}
                    tone={activeRole}
                    label={isZh ? "柔底按钮模式 (Soft)" : "Soft Surface Mode"}
                    statusText={softMode ? "SOFT" : "SOLID"}
                  />
                  <DsyToggle
                    checked={simulateDisabled}
                    onChange={setSimulateDisabled}
                    tone="neutral"
                    label={isZh ? "模拟禁用边界态" : "Simulate Disabled State"}
                    statusText={simulateDisabled ? "45%" : "ACTIVE"}
                  />
                </div>
              </div>
            </DsyCard>

            {/* Live Selected Component Preview */}
            <DsyCard
              radiusOverride={radius.box}
              eyebrow={isZh ? "实时渲染舞台" : "LIVE PREVIEW STAGE"}
              title={isZh ? selectedItem.name.zh : selectedItem.name.en}
              action={
                <DsyBadge tone={activeRole} variant="soft" mono>
                  {selectedItem.classHint}
                </DsyBadge>
              }
            >
              <div
                style={{
                  backgroundColor: "var(--dsy-base-200)",
                  borderColor: "var(--dsy-border)",
                  borderRadius: radius.box,
                }}
                className="space-y-4 border p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <DsyButton
                    tone={activeRole}
                    variant={softMode ? "soft" : "solid"}
                    disabled={simulateDisabled}
                    radiusOverride={radius.field}
                  >
                    <DsyIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? `${roleMeta.zh} 动作` : `${roleMeta.en} Action`}</span>
                  </DsyButton>
                  <DsyButton
                    tone={activeRole}
                    variant="outline"
                    disabled={simulateDisabled}
                    radiusOverride={radius.field}
                  >
                    {isZh ? "描边预览" : "Outline Preview"}
                  </DsyButton>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--dsy-base-100)",
                    borderColor: "var(--dsy-border)",
                    borderRadius: radius.field,
                  }}
                  className="space-y-1.5 border p-3"
                >
                  <div
                    style={{ color: "var(--dsy-ink-muted)", fontFamily: "var(--dsy-font-mono)" }}
                    className="text-[11px] font-semibold"
                  >
                    {selectedItem.contrastPair}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={{ color: "var(--dsy-success-ink)" }}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-bold"
                    >
                      <DsyIcon icon={CheckCircle2} size="xs" />
                      <span className="dsy-tabular">{selectedItem.ratio}</span>
                    </span>
                    <DsyBadge tone="success" variant="soft" mono>
                      WCAG AA PASS
                    </DsyBadge>
                  </div>
                </div>
              </div>
            </DsyCard>
          </div>

          {/* Right Filterable Catalog & Contrast Table */}
          <DsyCard
            className="lg:col-span-7"
            radiusOverride={radius.box}
            eyebrow={isZh ? "语义组件目录与对比度矩阵" : "COMPONENT CATALOG & CONTRAST LEDGER"}
            title={
              isZh
                ? `已匹配 ${filtered.length} / ${CATALOG_ITEMS.length} 项语义原语`
                : `Showing ${filtered.length} of ${CATALOG_ITEMS.length} Semantic Primitives`
            }
          >
            <div className="space-y-4">
              {/* Filter Bar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative min-w-0 flex-1">
                  <span
                    style={{ color: "var(--dsy-ink-muted)" }}
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
                  >
                    <DsyIcon icon={Search} size="xs" />
                  </span>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={isZh ? "按名称或语义类名检索..." : "Filter by name or class..."}
                    aria-label={isZh ? "检索语义组件" : "Filter semantic components"}
                    style={{
                      backgroundColor: "var(--dsy-base-200)",
                      color: "var(--dsy-ink)",
                      borderColor: "var(--dsy-border-strong)",
                      borderRadius: radius.field,
                    }}
                    className="dsy-ctrl dsy-focus h-9 w-full border pr-3 pl-8 text-[13px] outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "all", zh: "全部", en: "All" },
                      { id: "actions", zh: "动作", en: "Actions" },
                      { id: "inputs", zh: "输入", en: "Inputs" },
                      { id: "mockups", zh: "样机", en: "Mockups" },
                      { id: "display", zh: "展示", en: "Display" },
                    ] as const
                  ).map((tab) => {
                    const active = groupFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setGroupFilter(tab.id)}
                        style={{
                          borderRadius: "var(--dsy-radius-pill)",
                          backgroundColor: active
                            ? DSY_ROLE_TOKENS[activeRole].soft
                            : "var(--dsy-base-200)",
                          color: active
                            ? DSY_ROLE_TOKENS[activeRole].ink
                            : "var(--dsy-ink-secondary)",
                          borderColor: active
                            ? DSY_ROLE_TOKENS[activeRole].border
                            : "var(--dsy-border)",
                        }}
                        className="dsy-ctrl dsy-focus cursor-pointer border px-2.5 py-1 text-[11.5px] font-semibold"
                      >
                        {isZh ? tab.zh : tab.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Empty State Recovery or Responsive Table */}
              {filtered.length === 0 ? (
                <div
                  style={{
                    backgroundColor: "var(--dsy-base-200)",
                    borderColor: "var(--dsy-border)",
                    borderRadius: radius.box,
                  }}
                  className="flex flex-col items-center justify-center gap-3 border border-dashed p-8 text-center"
                >
                  <span style={{ color: "var(--dsy-ink-muted)" }}>
                    <DsyIcon icon={Filter} size="lg" />
                  </span>
                  <div className="space-y-1">
                    <div className="text-[14px] font-bold">
                      {isZh ? "没有匹配的语义组件" : "No Matching Semantic Primitives"}
                    </div>
                    <p style={{ color: "var(--dsy-ink-muted)" }} className="text-[12.5px]">
                      {isZh
                        ? "请清除关键词或重置分组筛选，恢复完整组件账本。"
                        : "Clear the search query or reset filters to restore the full component ledger."}
                    </p>
                  </div>
                  <DsyButton
                    tone={activeRole}
                    variant="solid"
                    size="sm"
                    onClick={handleResetFilters}
                  >
                    <DsyIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置筛选" : "Reset Filters"}</span>
                  </DsyButton>
                </div>
              ) : (
                <div
                  style={{
                    borderColor: "var(--dsy-border)",
                    borderRadius: radius.field,
                  }}
                  className="overflow-x-auto border"
                >
                  <table className="w-full min-w-[540px] border-collapse text-left text-[12.5px]">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--dsy-base-200)",
                          borderColor: "var(--dsy-border)",
                          color: "var(--dsy-ink-muted)",
                        }}
                        className="border-b font-mono text-[11px] uppercase"
                      >
                        <th className="px-3.5 py-2.5 font-semibold">
                          {isZh ? "组件原语" : "Primitive"}
                        </th>
                        <th className="px-3.5 py-2.5 font-semibold">
                          {isZh ? "语义类名" : "Class Hint"}
                        </th>
                        <th className="px-3.5 py-2.5 font-semibold">{isZh ? "角色" : "Role"}</th>
                        <th className="px-3.5 py-2.5 font-semibold">
                          {isZh ? "双极对比度" : "AA Contrast"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => {
                        const isSelected = selectedItem.id === item.id;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            style={{
                              backgroundColor: isSelected
                                ? DSY_ROLE_TOKENS[activeRole].soft
                                : "var(--dsy-base-100)",
                              borderColor: "var(--dsy-divider)",
                            }}
                            className="dsy-ctrl cursor-pointer border-b last:border-b-0"
                          >
                            <td className="px-3.5 py-3 font-semibold">
                              <div className="flex items-center gap-2">
                                <DsyIcon icon={Layers} size="xs" />
                                <span>{isZh ? item.name.zh : item.name.en}</span>
                              </div>
                            </td>
                            <td
                              style={{
                                color: "var(--dsy-ink-secondary)",
                                fontFamily: "var(--dsy-font-mono)",
                              }}
                              className="px-3.5 py-3 whitespace-nowrap"
                            >
                              {item.classHint}
                            </td>
                            <td className="px-3.5 py-3">
                              <DsyBadge tone={item.defaultRole} variant="soft" mono>
                                {item.defaultRole}
                              </DsyBadge>
                            </td>
                            <td
                              style={{
                                color: "var(--dsy-ink)",
                                fontFamily: "var(--dsy-font-mono)",
                              }}
                              className="dsy-tabular px-3.5 py-3 font-semibold whitespace-nowrap"
                            >
                              {item.ratio}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </DsyCard>
        </div>
      </div>
    </div>
  );
}
