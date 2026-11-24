import {
  ArrowRight,
  Blocks,
  Check,
  Code2,
  Copy,
  Download,
  Layers,
  Palette,
  RotateCcw,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  AuraGridMark,
  PrimeButton,
  PrimeCard,
  PrimeMessage,
  type PrimeSeverity,
  PrimeSplitButton,
  PrimeSwitch,
  PrimeTabs,
  PrimeTag,
  PrimeTreeSelect,
  SAMPLE_ORG_TREE,
} from "../primitives";

type ThemePreset = "Aura" | "Lara" | "Nora";

interface EnterpriseRow {
  sku: string;
  name: { zh: string; en: string };
  deptKey: string;
  dept: string;
  stock: number;
  status: "instock" | "lowstock" | "outofstock";
}

const ENTERPRISE_ROWS: EnterpriseRow[] = [
  {
    sku: "PV-401",
    name: { zh: "企业级 DataTable 虚拟网格", en: "Enterprise DataTable Grid" },
    deptKey: "platform/datatable",
    dept: "DataTable Engine",
    stock: 214,
    status: "instock",
  },
  {
    sku: "PV-408",
    name: { zh: "Aura 三层设计令牌编译器", en: "Aura Styled Token Engine" },
    deptKey: "platform/tokens",
    dept: "Design Tokens",
    stock: 96,
    status: "instock",
  },
  {
    sku: "PV-415",
    name: { zh: "多级仓储 TreeSelect 同步器", en: "Warehouse TreeSelect Sync" },
    deptKey: "operations/warehouse",
    dept: "Warehouse Sync",
    stock: 18,
    status: "lowstock",
  },
  {
    sku: "PV-422",
    name: { zh: "PassThrough 样式注入管线", en: "PassThrough PT Pipeline" },
    deptKey: "operations/billing",
    dept: "Ledger & Billing",
    stock: 0,
    status: "outofstock",
  },
];

export default function PrimeVueLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState<
    "docs" | "components" | "theming" | "passthrough"
  >("theming");
  const [preset, setPreset] = React.useState<ThemePreset>("Aura");
  const [treeNode, setTreeNode] = React.useState<string | null>(null);
  const [skuQuery, setSkuQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | EnterpriseRow["status"]>("all");
  const [ptStriped, setPtStriped] = React.useState(true);
  const [ptAccentHeader, setPtAccentHeader] = React.useState(false);
  const [copiedCli, setCopiedCli] = React.useState(false);
  const [notice, setNotice] = React.useState<string | null>(null);

  const presetTokens: Record<
    ThemePreset,
    {
      radius: string;
      ctrlRadius: string;
      headerBg: string;
      borderWidth: string;
      shadow: string;
      desc: { zh: string; en: string };
    }
  > = {
    Aura: {
      radius: "var(--prv-radius-lg)",
      ctrlRadius: "var(--prv-radius-sm)",
      headerBg: "var(--prv-bg-muted)",
      borderWidth: "1px",
      shadow: "var(--prv-shadow-card)",
      desc: {
        zh: "现代默认预设：通透圆角、祖母绿语义焦点与轻盈 Slate/Zinc 表面阶梯。",
        en: "Modern default preset featuring smooth corners, Aura Emerald focus, and crisp Slate/Zinc surfaces.",
      },
    },
    Lara: {
      radius: "var(--prv-radius-md)",
      ctrlRadius: "var(--prv-radius-xs)",
      headerBg: "var(--prv-primary-soft)",
      borderWidth: "1px",
      shadow: "var(--prv-shadow-popover)",
      desc: {
        zh: "经典企业预设：强化表头色带识别度与扎实卡片阴影层次。",
        en: "Classic enterprise preset with tinted section headers and structured card elevation.",
      },
    },
    Nora: {
      radius: "var(--prv-radius-xs)",
      ctrlRadius: "2px",
      headerBg: "var(--prv-bg-subtle)",
      borderWidth: "2px",
      shadow: "none",
      desc: {
        zh: "极简扁平预设：硬朗直角轮廓、零冗余阴影与高密度工程表格观感。",
        en: "Minimalist flat preset with crisp geometric edges, zero shadows, and high-density clarity.",
      },
    },
  };

  const activePreset = presetTokens[preset];

  const filteredRows = ENTERPRISE_ROWS.filter((row) => {
    if (treeNode && !row.deptKey.startsWith(treeNode)) return false;
    if (skuQuery.trim() && !row.sku.toLowerCase().includes(skuQuery.trim().toLowerCase()))
      return false;
    if (statusFilter !== "all" && row.status !== statusFilter) return false;
    return true;
  });

  const severityMeta = (s: EnterpriseRow["status"]): { sev: PrimeSeverity; label: string } => {
    if (s === "instock") return { sev: "success", label: isZh ? "充足" : "INSTOCK" };
    if (s === "lowstock") return { sev: "warn", label: isZh ? "低库存" : "LOWSTOCK" };
    return { sev: "danger", label: isZh ? "缺货" : "OUTOFSTOCK" };
  };

  const handleCopyCli = () => {
    setCopiedCli(true);
    setNotice(
      isZh
        ? "已复制：pnpm add primevue @primeuix/themes"
        : "Copied: pnpm add primevue @primeuix/themes"
    );
    window.setTimeout(() => setCopiedCli(false), 1400);
  };

  const definePresetSnippet = `import PrimeVue from 'primevue/config';
import ${preset} from '@primeuix/themes/${preset.toLowerCase()}';
import { definePreset } from '@primeuix/themes';

const BrandPreset = definePreset(${preset}, {
  semantic: {
    primary: { 500: '{emerald.500}', 700: '{emerald.700}' }
  }
});

app.use(PrimeVue, {
  theme: { preset: BrandPreset, options: { cssLayer: true } }
});`;

  return (
    <div
      style={{
        backgroundColor: "var(--prv-bg)",
        color: "var(--prv-ink)",
        fontFamily: "var(--prv-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Official primevue.org Sticky Navigation Header with Real <nav> */}
      <header
        style={{
          backgroundColor: "var(--prv-bg-card)",
          borderColor: "var(--prv-border)",
        }}
        className="sticky top-0 z-30 border-b"
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <AuraGridMark className="h-7 w-7" />
              <span className="text-sm font-bold tracking-[-0.02em]">AuraGrid · PrimeVue</span>
              <PrimeTag severity="success">v4.3</PrimeTag>
            </div>

            <nav
              aria-label={isZh ? "主导航" : "Main navigation"}
              className="hidden items-center gap-1 md:flex"
            >
              {(
                [
                  { id: "docs", zh: "快速起步", en: "Docs" },
                  { id: "components", zh: "企业组件", en: "Components" },
                  { id: "theming", zh: "预设主题", en: "Theming" },
                  { id: "passthrough", zh: "PassThrough", en: "PassThrough" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  style={{
                    backgroundColor:
                      activeNav === item.id ? "var(--prv-primary-soft)" : "transparent",
                    color:
                      activeNav === item.id ? "var(--prv-primary-ink)" : "var(--prv-ink-secondary)",
                    borderRadius: "var(--prv-radius-sm)",
                  }}
                  className="prv-ctrl prv-focus cursor-pointer px-3 py-1.5 text-xs font-semibold"
                >
                  {isZh ? item.zh : item.en}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <PrimeTabs
              ariaLabel="Theme preset"
              value={preset}
              onChange={(next) => {
                setPreset(next);
                setNotice(
                  isZh
                    ? `已切换至 PrimeVue 4 ${next} 主题预设。`
                    : `Switched live preset to ${next}.`
                );
              }}
              options={[
                { value: "Aura", label: "Aura" },
                { value: "Lara", label: "Lara" },
                { value: "Nora", label: "Nora" },
              ]}
            />
          </div>
        </div>
      </header>

      {/* Authentic primevue.org Hero Band */}
      <section
        style={{
          backgroundColor: "var(--prv-bg-card)",
          borderColor: "var(--prv-border)",
        }}
        className="border-b px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <PrimeTag severity="success">
                <Sparkles size={11} />
                <span>PRIMEVUE 4 · {preset.toUpperCase()}</span>
              </PrimeTag>
              <PrimeTag severity="secondary">80+ VUE 3 COMPONENTS</PrimeTag>
            </div>

            <h1 className="text-3xl leading-[1.12] font-bold tracking-[-0.035em] sm:text-5xl">
              {isZh ? (
                <>
                  新一代 <span style={{ color: "var(--prv-primary-ink)" }}>Vue.js</span> 企业级 UI
                  组件套件
                </>
              ) : (
                <>
                  The Next-Gen UI Suite for{" "}
                  <span style={{ color: "var(--prv-primary-ink)" }}>Vue.js</span>
                </>
              )}
            </h1>

            <p
              style={{ color: "var(--prv-ink-secondary)" }}
              className="max-w-2xl text-sm leading-relaxed sm:text-base"
            >
              {isZh
                ? "内置 Aura、Lara、Nora 三大设计令牌预设、80+ 开箱即用企业组件（列内联筛选 DataTable、TreeSelect、SplitButton）以及声明式 PassThrough (pt) 深度定制架构。"
                : "Elevate Vue apps with 80+ accessible enterprise components, Styled Mode presets (Aura, Lara, Nora), inline-filter DataTables, TreeSelects, and declarative PassThrough (pt) theming."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <PrimeSplitButton
              label={isZh ? "立即开始" : "Get Started"}
              icon={<Download size={13} />}
              onPrimaryClick={handleCopyCli}
              items={[
                {
                  id: "aura",
                  label: isZh ? "启用 Aura 预设" : "Use Aura Preset",
                  meta: "Default",
                  onClick: () => setPreset("Aura"),
                },
                {
                  id: "lara",
                  label: isZh ? "启用 Lara 预设" : "Use Lara Preset",
                  meta: "Classic",
                  onClick: () => setPreset("Lara"),
                },
                {
                  id: "nora",
                  label: isZh ? "启用 Nora 预设" : "Use Nora Preset",
                  meta: "Minimal",
                  onClick: () => setPreset("Nora"),
                },
              ]}
            />

            <button
              type="button"
              onClick={handleCopyCli}
              style={{
                backgroundColor: "var(--prv-bg-subtle)",
                borderColor: "var(--prv-border-strong)",
                color: "var(--prv-ink)",
                borderRadius: activePreset.ctrlRadius,
                fontFamily: "var(--prv-font-mono)",
              }}
              className="prv-ctrl prv-focus inline-flex h-9 cursor-pointer items-center gap-2 border px-3 text-xs"
            >
              <Terminal size={13} style={{ color: "var(--prv-primary-ink)" }} />
              <span>pnpm add primevue @primeuix/themes</span>
              {copiedCli ? <Check size={13} /> : <Copy size={13} />}
            </button>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-10 px-4 py-8 sm:px-6">
        {notice && (
          <PrimeMessage severity="success" title={isZh ? "工作台反馈" : "Preset Feedback"}>
            {notice}
          </PrimeMessage>
        )}

        {/* Signature Live Aura / Lara / Nora Preset Studio + Inline-Filter DataTable + PassThrough */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div
                style={{ color: "var(--prv-primary-ink)", fontFamily: "var(--prv-font-mono)" }}
                className="text-xs font-semibold uppercase"
              >
                Styled Mode · Preset: {preset} · PassThrough (:pt)
              </div>
              <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                {isZh
                  ? "实时预设切换、内联筛选 DataTable 与 PassThrough 演练台"
                  : "Live Preset Switcher, Enterprise DataTable & PassThrough Studio"}
              </h2>
              <p style={{ color: "var(--prv-ink-muted)" }} className="mt-0.5 text-xs sm:text-sm">
                {isZh ? activePreset.desc.zh : activePreset.desc.en}
              </p>
            </div>
            <PrimeTabs
              ariaLabel="Switch PrimeVue preset"
              value={preset}
              onChange={setPreset}
              options={[
                { value: "Aura", label: "Aura" },
                { value: "Lara", label: "Lara" },
                { value: "Nora", label: "Nora" },
              ]}
            />
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Left 7-col: Live Inline-Filter Enterprise DataTable + TreeSelect */}
            <div
              style={{
                backgroundColor: "var(--prv-bg-card)",
                borderColor: "var(--prv-border)",
                borderWidth: activePreset.borderWidth,
                borderRadius: activePreset.radius,
                boxShadow: activePreset.shadow,
              }}
              className="min-w-0 overflow-hidden border lg:col-span-7"
            >
              <div
                style={{
                  backgroundColor: ptAccentHeader
                    ? "var(--prv-primary-soft)"
                    : activePreset.headerBg,
                  borderColor: "var(--prv-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-3"
              >
                <div>
                  <div
                    style={{
                      color: ptAccentHeader ? "var(--prv-primary-ink)" : "var(--prv-ink)",
                    }}
                    className="text-sm font-bold"
                  >
                    {isZh ? `企业物料 DataTable (${preset})` : `Enterprise DataTable (${preset})`}
                  </div>
                  <div style={{ color: "var(--prv-ink-muted)" }} className="text-[11px]">
                    {isZh
                      ? "联动右侧 TreeSelect 与列内联筛选器"
                      : "Live inline column filters synced with TreeSelect"}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <PrimeTreeSelect
                    nodes={SAMPLE_ORG_TREE}
                    value={treeNode}
                    onChange={setTreeNode}
                    placeholder={isZh ? "部门 TreeSelect..." : "Department Tree..."}
                    clearLabel={isZh ? "清除部门" : "Clear branch"}
                  />
                  <PrimeButton
                    variant="secondary"
                    size="xs"
                    onClick={() => {
                      setTreeNode(null);
                      setSkuQuery("");
                      setStatusFilter("all");
                    }}
                  >
                    <RotateCcw size={12} />
                    <span>{isZh ? "重置" : "Reset"}</span>
                  </PrimeButton>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--prv-bg-muted)",
                        borderColor: "var(--prv-border)",
                        color: "var(--prv-ink-muted)",
                        fontFamily: "var(--prv-font-mono)",
                      }}
                      className="border-b text-[11px] uppercase"
                    >
                      <th className="px-3.5 py-2 font-semibold">SKU</th>
                      <th className="px-3.5 py-2 font-semibold">{isZh ? "模块" : "MODULE"}</th>
                      <th className="px-3.5 py-2 font-semibold">{isZh ? "库存" : "STOCK"}</th>
                      <th className="px-3.5 py-2 font-semibold">{isZh ? "状态" : "STATUS"}</th>
                    </tr>
                    <tr
                      style={{
                        backgroundColor: "var(--prv-bg-subtle)",
                        borderColor: "var(--prv-border)",
                      }}
                      className="border-b"
                    >
                      <th className="px-3.5 py-2">
                        <input
                          value={skuQuery}
                          onChange={(e) => setSkuQuery(e.target.value)}
                          placeholder="PV-4..."
                          aria-label="Filter SKU"
                          style={{
                            backgroundColor: "var(--prv-bg-card)",
                            borderColor: "var(--prv-input)",
                            color: "var(--prv-ink)",
                            borderRadius: activePreset.ctrlRadius,
                          }}
                          className="prv-ctrl prv-focus w-24 border px-2 py-1 font-mono text-[11px] font-normal"
                        />
                      </th>
                      <th className="px-3.5 py-2 text-[11px] font-normal text-[var(--prv-ink-muted)]">
                        {treeNode ?? (isZh ? "全部组织分支" : "All org branches")}
                      </th>
                      <th className="px-3.5 py-2" />
                      <th className="px-3.5 py-2">
                        <select
                          value={statusFilter}
                          onChange={(e) =>
                            setStatusFilter(e.target.value as "all" | EnterpriseRow["status"])
                          }
                          aria-label="Filter status"
                          style={{
                            backgroundColor: "var(--prv-bg-card)",
                            borderColor: "var(--prv-input)",
                            color: "var(--prv-ink)",
                            borderRadius: activePreset.ctrlRadius,
                          }}
                          className="prv-ctrl prv-focus border px-2 py-1 text-[11px] font-medium"
                        >
                          <option value="all">{isZh ? "全部" : "All"}</option>
                          <option value="instock">{isZh ? "充足" : "INSTOCK"}</option>
                          <option value="lowstock">{isZh ? "低库存" : "LOWSTOCK"}</option>
                          <option value="outofstock">{isZh ? "缺货" : "OUTOFSTOCK"}</option>
                        </select>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRows.map((row, idx) => {
                      const tag = severityMeta(row.status);
                      return (
                        <tr
                          key={row.sku}
                          style={{
                            borderColor: "var(--prv-border)",
                            backgroundColor:
                              ptStriped && idx % 2 === 1
                                ? "var(--prv-bg-subtle)"
                                : "var(--prv-bg-card)",
                          }}
                          className="prv-ctrl border-b last:border-b-0 hover:bg-[var(--prv-bg-hover)]"
                        >
                          <td
                            style={{
                              fontFamily: "var(--prv-font-mono)",
                              color: "var(--prv-primary-ink)",
                            }}
                            className="prv-tabular px-3.5 py-2.5 font-semibold"
                          >
                            {row.sku}
                          </td>
                          <td className="px-3.5 py-2.5">
                            <div className="font-medium">{isZh ? row.name.zh : row.name.en}</div>
                            <div style={{ color: "var(--prv-ink-muted)" }} className="text-[11px]">
                              {row.dept}
                            </div>
                          </td>
                          <td
                            style={{ fontFamily: "var(--prv-font-mono)" }}
                            className="prv-tabular px-3.5 py-2.5 font-semibold"
                          >
                            {row.stock}
                          </td>
                          <td className="px-3.5 py-2.5">
                            <PrimeTag severity={tag.sev}>{tag.label}</PrimeTag>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div
                style={{
                  backgroundColor: "var(--prv-bg-subtle)",
                  borderColor: "var(--prv-border)",
                  color: "var(--prv-ink-muted)",
                }}
                className="flex items-center justify-between border-t px-4 py-2 text-xs"
              >
                <span className="prv-tabular font-mono">
                  {filteredRows.length} / {ENTERPRISE_ROWS.length} {isZh ? "条记录" : "rows"}
                </span>
                <PrimeTag severity="info">pt: active</PrimeTag>
              </div>
            </div>

            {/* Right 5-col: Live PassThrough (:pt) & definePreset Code */}
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <PrimeCard
                title={
                  isZh ? "PassThrough (pt) 与 definePreset" : "PassThrough (:pt) & definePreset"
                }
                subtitle={
                  isZh
                    ? "开关下方选项即可直接覆写左侧 DataTable 内部 DOM 样式"
                    : "Toggle PassThrough hooks below to restyle the live DataTable on the left"
                }
              >
                <div className="space-y-4 p-4">
                  <div className="space-y-3">
                    <PrimeSwitch
                      checked={ptStriped}
                      onChange={setPtStriped}
                      label={isZh ? "pt.bodyRow 斑马纹底色" : "pt.bodyRow Striped Rows"}
                    />
                    <PrimeSwitch
                      checked={ptAccentHeader}
                      onChange={setPtAccentHeader}
                      label={isZh ? "pt.header 祖母绿软底表头" : "pt.header Emerald Soft Tint"}
                    />
                  </div>

                  <div
                    style={{
                      backgroundColor: "var(--prv-bg-subtle)",
                      borderColor: "var(--prv-border)",
                      borderRadius: activePreset.ctrlRadius,
                    }}
                    className="overflow-x-auto border p-3"
                  >
                    <div className="mb-1.5 flex items-center justify-between text-[11px] text-[var(--prv-ink-muted)]">
                      <span className="inline-flex items-center gap-1 font-mono font-semibold">
                        <Code2 size={12} style={{ color: "var(--prv-primary-ink)" }} />
                        main.ts
                      </span>
                      <span className="font-mono">{preset}</span>
                    </div>
                    <pre
                      style={{
                        fontFamily: "var(--prv-font-mono)",
                        color: "var(--prv-ink-secondary)",
                      }}
                      className="text-[11px] leading-relaxed"
                    >
                      <code>{definePresetSnippet}</code>
                    </pre>
                  </div>
                </div>
              </PrimeCard>
            </div>
          </div>
        </section>

        {/* PrimeVue 4 Core Pillars */}
        <section className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: <Palette size={17} />,
              tag: "Styled Mode",
              title: { zh: "三层令牌预设架构", en: "Three-Tier Design Tokens" },
              desc: {
                zh: "原始色阶、语义变量与组件令牌清晰分层，一键在 Aura、Lara 与 Nora 之间自由切换。",
                en: "Primitive, semantic, and component tokens let teams switch cleanly across Aura, Lara, and Nora.",
              },
            },
            {
              icon: <Layers size={17} />,
              tag: ":pt API",
              title: { zh: "PassThrough 内部穿透", en: "PassThrough DOM Hooks" },
              desc: {
                zh: "直达每个组件的 root、header、bodyRow 与 paginator 节点，与 Tailwind CSS 无缝融合。",
                en: "Target internal DOM sections—root, header, bodyRow, paginator—directly with Tailwind utilities.",
              },
            },
            {
              icon: <Blocks size={17} />,
              tag: "80+ Widgets",
              title: { zh: "完备企业级数据组件", en: "Complete Enterprise Suite" },
              desc: {
                zh: "涵盖 DataTable、TreeSelect、SplitButton、VirtualScroller 与 OrganizationChart 等高频组件。",
                en: "Ships DataTable, TreeSelect, SplitButton, VirtualScroller, and Charts ready for complex workflows.",
              },
            },
          ].map((pillar) => (
            <PrimeCard key={pillar.tag} className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <span
                  style={{
                    backgroundColor: "var(--prv-primary-soft)",
                    color: "var(--prv-primary-ink)",
                    borderRadius: activePreset.ctrlRadius,
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center"
                >
                  {pillar.icon}
                </span>
                <PrimeTag severity="success">{pillar.tag}</PrimeTag>
              </div>
              <h3 className="text-sm font-bold">{isZh ? pillar.title.zh : pillar.title.en}</h3>
              <p style={{ color: "var(--prv-ink-secondary)" }} className="text-xs leading-relaxed">
                {isZh ? pillar.desc.zh : pillar.desc.en}
              </p>
              <div
                style={{ color: "var(--prv-primary-ink)" }}
                className="inline-flex items-center gap-1 text-xs font-semibold"
              >
                <span>{isZh ? "查看文档" : "Read Docs"}</span>
                <ArrowRight size={12} />
              </div>
            </PrimeCard>
          ))}
        </section>
      </main>

      {/* Clean PrimeVue Enterprise Footer */}
      <footer
        style={{
          backgroundColor: "var(--prv-bg-card)",
          borderColor: "var(--prv-border)",
        }}
        className="mt-8 border-t px-4 py-8 sm:px-6"
      >
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <AuraGridMark className="h-6 w-6" />
              <span className="text-sm font-bold">AuraGrid · PrimeVue 4</span>
            </div>
            <p style={{ color: "var(--prv-ink-muted)" }} className="text-xs leading-relaxed">
              {isZh
                ? "面向 Vue 3 的开源企业级组件库与 Aura 设计令牌体系。"
                : "Next-generation open-source Vue UI suite with Styled Mode and PassThrough."}
            </p>
          </div>
          {[
            {
              title: isZh ? "主题预设" : "Presets",
              links: ["Aura (Default)", "Lara Classic", "Nora Minimal", "Unstyled + Tailwind"],
            },
            {
              title: isZh ? "核心组件" : "Components",
              links: ["DataTable", "TreeSelect", "SplitButton", "PassThrough API"],
            },
            {
              title: isZh ? "开源社区" : "Community",
              links: ["GitHub", "Discord", "Release Notes", "MIT License"],
            },
          ].map((col) => (
            <div key={col.title} className="space-y-2">
              <div className="text-xs font-bold">{col.title}</div>
              <ul style={{ color: "var(--prv-ink-muted)" }} className="space-y-1.5 text-xs">
                {col.links.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
