import { ArrowRight, Code2, Download, Layers, Sparkles } from "lucide-react";
import * as React from "react";
import {
  AuraGridMark,
  PrimeButton,
  PrimeCard,
  PrimeMessage,
  PrimeSplitButton,
  PrimeTabs,
  PrimeTag,
  PrimeTreeSelect,
  SAMPLE_ORG_TREE,
} from "../primitives";

type TokenTier = "primitive" | "semantic" | "component";
type DensityMode = "compact" | "standard";

export default function PrimeVueLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tier, setTier] = React.useState<TokenTier>("semantic");
  const [density, setDensity] = React.useState<DensityMode>("standard");
  const [treeNode, setTreeNode] = React.useState<string | null>("platform/tokens");
  const [notice, setNotice] = React.useState<string | null>(null);

  const tierMap: Record<
    TokenTier,
    { title: string; summary: string; rows: Array<{ key: string; value: string; note: string }> }
  > = {
    primitive: {
      title: isZh ? "第 1 层 · Primitive 原始色阶" : "Tier 1 · Primitive Scales",
      summary: isZh
        ? "无上下文色彩与中性表面原料池，独立维护 Emerald 50–950 与 Slate/Zinc 中性阶。"
        : "Context-free color scales pairing Emerald 50–950 with Slate/Zinc neutral ladders.",
      rows: [
        {
          key: "emerald.700",
          value: "#047857",
          note: isZh ? "亮色 AA 校准基准" : "Light AA anchor",
        },
        {
          key: "emerald.400",
          value: "#34d399",
          note: isZh ? "暗色高对比主色" : "Dark luminous primary",
        },
        {
          key: "surface.900",
          value: "#18181b",
          note: isZh ? "Aura 暗色卡片层" : "Aura dark card plane",
        },
      ],
    },
    semantic: {
      title: isZh ? "第 2 层 · Semantic 语义映射" : "Tier 2 · Semantic Mapping",
      summary: isZh
        ? "将原始色阶绑定至亮暗双极角色（--prv-primary、--prv-bg-card、--prv-ring），切极零改动业务代码。"
        : "Maps primitive palettes into Light/Dark roles (--prv-primary, --prv-bg-card, --prv-ring).",
      rows: [
        {
          key: "--prv-primary",
          value: "#047857 / #34d399",
          note: isZh ? "自动反相按钮文字" : "Auto-inverted CTA ink",
        },
        {
          key: "--prv-primary-soft",
          value: "#ecfdf5 / #092c22",
          note: isZh ? "TreeSelect 选中态" : "TreeSelect highlight",
        },
        {
          key: "--prv-border",
          value: "#e2e8f0 / #27272a",
          note: isZh ? "1px 表格细线" : "1px table hairlines",
        },
      ],
    },
    component: {
      title: isZh ? "第 3 层 · Component & Pass-Through" : "Tier 3 · Component & Pass-Through",
      summary: isZh
        ? "直接面向 DataTable、TreeSelect 与 SplitButton 的组件级令牌与 declarative pt 属性覆写。"
        : "Component-scoped tokens and declarative pt section hooks for DataTable, TreeSelect & SplitButton.",
      rows: [
        {
          key: "datatable.header.cell",
          value: "var(--prv-bg-muted)",
          note: isZh ? "内联筛选表头行" : "Inline filter row",
        },
        {
          key: "splitbutton.divider",
          value: "var(--prv-primary-active)",
          note: isZh ? "1px 分裂缝线" : "1px split seam",
        },
        {
          key: "treeselect.node.active",
          value: "var(--prv-primary-soft)",
          note: isZh ? "高亮层级节点" : "Active branch fill",
        },
      ],
    },
  };

  const activeTier = tierMap[tier];

  return (
    <div
      style={{
        backgroundColor: "var(--prv-bg)",
        color: "var(--prv-ink)",
        fontFamily: "var(--prv-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Aura Top Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--prv-bg-card)",
          borderColor: "var(--prv-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <AuraGridMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold tracking-[-0.02em]">
                AuraGrid Enterprise
              </div>
              <div
                style={{ fontFamily: "var(--prv-font-mono)", color: "var(--prv-ink-muted)" }}
                className="truncate text-[10.5px]"
              >
                PRIMEVUE v4 AURA · MIT CSS VARIABLES
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PrimeTag severity="success">AURA PRESET</PrimeTag>
            <PrimeSplitButton
              label={isZh ? "快速安装" : "Install Preset"}
              icon={<Download size={13} />}
              onPrimaryClick={() =>
                setNotice(
                  isZh
                    ? "已复制：pnpm add primevue @primeuix/themes"
                    : "Copied: pnpm add primevue @primeuix/themes"
                )
              }
              items={[
                {
                  id: "aura",
                  label: isZh ? "导入 Aura 祖母绿主题" : "Import Aura Emerald",
                  meta: "aura.ts",
                  onClick: () =>
                    setNotice(
                      isZh ? "已选择 Aura Emerald 亮暗双极预设。" : "Selected Aura Emerald preset."
                    ),
                },
                {
                  id: "pt",
                  label: isZh ? "启用 Pass-Through 模式" : "Enable Pass-Through",
                  meta: "pt",
                  onClick: () =>
                    setNotice(
                      isZh ? "已开启 pt.root 声明式覆写示例。" : "Enabled declarative pt override."
                    ),
                },
              ]}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6">
        {notice && (
          <PrimeMessage severity="success" title={isZh ? "工作台反馈" : "Preset Action"}>
            {notice}
          </PrimeMessage>
        )}

        {/* Hero Split */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <PrimeTag severity="info">
                <Sparkles size={11} />
                <span>VUE 3 · AURA</span>
              </PrimeTag>
              <PrimeTag severity="secondary">3-TIER TOKENS</PrimeTag>
            </div>
            <h1 className="text-2xl leading-[1.15] font-bold tracking-[-0.03em] sm:text-3xl">
              {isZh
                ? "三层令牌驱动的 Vue 企业级数据界面"
                : "Three-Tier Token Architecture for Enterprise Vue"}
            </h1>
            <p
              style={{ color: "var(--prv-ink-secondary)" }}
              className="text-[13.5px] leading-[1.65]"
            >
              {isZh
                ? "PrimeVue v4 Aura 以清爽的 Slate/Zinc 中性表面托举祖母绿交互焦点，内置列内联筛选 DataTable、层级 TreeSelect、SplitButton 与零入侵 Pass-Through (pt) 深度定制能力。"
                : "PrimeVue v4 Aura pairs airy Slate/Zinc neutral surfaces with crisp Aura Emerald accents—shipping inline-filter DataTables, hierarchical TreeSelects, SplitButtons, and declarative Pass-Through (pt) theming."}
            </p>

            {/* Interactive mini controls */}
            <PrimeCard
              title={isZh ? "实时 TreeSelect 与密度预览" : "Live TreeSelect & Density Preview"}
              action={
                <PrimeTabs
                  ariaLabel={isZh ? "界面密度" : "UI Density"}
                  value={density}
                  onChange={setDensity}
                  options={[
                    { value: "compact", label: isZh ? "紧凑" : "Compact" },
                    { value: "standard", label: isZh ? "标准" : "Standard" },
                  ]}
                />
              }
            >
              <div className={density === "compact" ? "space-y-2.5 p-3" : "space-y-3.5 p-4"}>
                <PrimeTreeSelect
                  nodes={SAMPLE_ORG_TREE}
                  value={treeNode}
                  onChange={setTreeNode}
                  placeholder={isZh ? "选择业务模块..." : "Select module branch..."}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{ fontFamily: "var(--prv-font-mono)", color: "var(--prv-ink-muted)" }}
                    className="text-xs"
                  >
                    node: {treeNode ?? "all"} · density: {density}
                  </span>
                  <PrimeButton
                    variant="contrast"
                    size="xs"
                    onClick={() =>
                      setNotice(
                        isZh
                          ? `已按 ${treeNode ?? "全部节点"} (${density}) 刷新组件视图。`
                          : `Synced preview for ${treeNode ?? "all nodes"} (${density}).`
                      )
                    }
                  >
                    <span>{isZh ? "应用预览" : "Apply"}</span>
                    <ArrowRight size={12} />
                  </PrimeButton>
                </div>
              </div>
            </PrimeCard>
          </div>

          {/* Right 6-col 3-Tier Token Explorer */}
          <div className="min-w-0 lg:col-span-6">
            <PrimeCard
              title={activeTier.title}
              subtitle={activeTier.summary}
              action={
                <PrimeTabs
                  ariaLabel={isZh ? "令牌层级" : "Token tier"}
                  value={tier}
                  onChange={setTier}
                  options={[
                    { value: "primitive", label: "Primitive" },
                    { value: "semantic", label: "Semantic" },
                    { value: "component", label: "Component" },
                  ]}
                />
              }
            >
              <div className="space-y-3 p-4">
                <div
                  style={{
                    borderColor: "var(--prv-border)",
                    borderRadius: "var(--prv-radius-md)",
                  }}
                  className="overflow-x-auto border"
                >
                  <table className="w-full min-w-[420px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--prv-bg-muted)",
                          borderColor: "var(--prv-border)",
                          color: "var(--prv-ink-muted)",
                          fontFamily: "var(--prv-font-mono)",
                        }}
                        className="border-b text-[11px]"
                      >
                        <th className="px-3 py-2 font-semibold">TOKEN</th>
                        <th className="px-3 py-2 font-semibold">VALUE</th>
                        <th className="px-3 py-2 font-semibold">{isZh ? "用途" : "ROLE"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeTier.rows.map((r) => (
                        <tr
                          key={r.key}
                          style={{ borderColor: "var(--prv-border)" }}
                          className="border-b last:border-b-0"
                        >
                          <td
                            style={{
                              fontFamily: "var(--prv-font-mono)",
                              color: "var(--prv-primary-ink)",
                            }}
                            className="px-3 py-2 font-semibold whitespace-nowrap"
                          >
                            {r.key}
                          </td>
                          <td
                            style={{ fontFamily: "var(--prv-font-mono)", color: "var(--prv-ink)" }}
                            className="prv-tabular px-3 py-2 whitespace-nowrap"
                          >
                            {r.value}
                          </td>
                          <td style={{ color: "var(--prv-ink-secondary)" }} className="px-3 py-2">
                            {r.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--prv-bg-subtle)",
                    borderColor: "var(--prv-border)",
                    borderRadius: "var(--prv-radius-md)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2.5 text-xs"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Code2 size={14} style={{ color: "var(--prv-primary-ink)" }} />
                    <span>definePreset(Aura, {"{ semantic: { primary: emerald } }"})</span>
                  </span>
                  <PrimeTag severity="success">
                    <Layers size={11} />
                    <span>$dt() READY</span>
                  </PrimeTag>
                </div>
              </div>
            </PrimeCard>
          </div>
        </div>
      </main>
    </div>
  );
}
