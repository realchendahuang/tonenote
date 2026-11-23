import {
  ArrowRight,
  Check,
  Command,
  Copy,
  Database,
  Layers,
  PanelRight,
  Search,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  RegistryKitMark,
  ShadcnBadge,
  ShadcnButton,
  ShadcnCard,
  ShadcnKbd,
  ShadcnTabs,
} from "../primitives";

type PkgManager = "pnpm" | "npm" | "yarn" | "bun";
type BlockCategory = "all" | "overlays" | "tables" | "forms";
type RadiusPreset = "4px" | "6px" | "8px";

export default function ShadcnLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [pm, setPm] = React.useState<PkgManager>("pnpm");
  const [radiusPreset, setRadiusPreset] = React.useState<RadiusPreset>("6px");
  const [category, setCategory] = React.useState<BlockCategory>("all");
  const [cmdQuery, setCmdQuery] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  const cliCommand: Record<PkgManager, string> = {
    pnpm: "pnpm dlx registrykit@latest add command data-table sheet",
    npm: "npx registrykit@latest add command data-table sheet",
    yarn: "yarn dlx registrykit@latest add command data-table sheet",
    bun: "bunx --bun registrykit@latest add command data-table sheet",
  };

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const quickCommands = [
    {
      id: "cmd-dt",
      label: isZh ? "插入分面筛选 DataTable 模板" : "Scaffold Faceted DataTable",
      meta: "table.tsx",
      shortcut: "⌘1",
    },
    {
      id: "cmd-sheet",
      label: isZh ? "生成右侧滑出 Sheet 详情抽屉" : "Add Right Slide-Over Sheet",
      meta: "sheet.tsx",
      shortcut: "⌘2",
    },
    {
      id: "cmd-dialog",
      label: isZh ? "接入全局 ⌘K Command 检索框" : "Install Global ⌘K Command",
      meta: "command.tsx",
      shortcut: "⌘K",
    },
    {
      id: "cmd-form",
      label: isZh ? "校验表单 Input + Inline Alert" : "Validated Input & Inline Alert",
      meta: "form.tsx",
      shortcut: "⌘4",
    },
  ].filter(
    (c) =>
      !cmdQuery.trim() ||
      c.label.toLowerCase().includes(cmdQuery.toLowerCase()) ||
      c.meta.toLowerCase().includes(cmdQuery.toLowerCase())
  );

  const blocks = [
    {
      id: "blk-command",
      cat: "overlays" as const,
      file: "components/ui/command.tsx",
      badge: "⌘K",
      title: { zh: "Command 全局指令框", en: "Command (⌘K) Dialog" },
      desc: {
        zh: "键盘优先分组检索面板，支持拼音/关键字过滤、快捷键提示徽章与零弹跳 160ms 缩放入场。",
        en: "Keyboard-first grouped command palette with instant filtering, kbd keycaps, and crisp 160ms scale-fade.",
      },
      icon: <Command size={15} />,
    },
    {
      id: "blk-datatable",
      cat: "tables" as const,
      file: "components/ui/data-table.tsx",
      badge: "Bulk",
      title: { zh: "分面 DataTable 控制台", en: "Faceted DataTable" },
      desc: {
        zh: "1px 锌灰细线表框搭配状态分面筛选、列排序、勾选批量操作条与 390px 安全横向滚动。",
        en: "1px zinc hairline frame with faceted status pills, column sorting, bulk row selection, and 390px scroll safety.",
      },
      icon: <Database size={15} />,
    },
    {
      id: "blk-sheet",
      cat: "overlays" as const,
      file: "components/ui/sheet.tsx",
      badge: "Drawer",
      title: { zh: "Sheet 右侧滑出抽屉", en: "Slide-Over Sheet" },
      desc: {
        zh: "在不离开数据表上下文的情况下展开详情与表单编辑，200ms 平滑滑入并支持 ESC 键关闭。",
        en: "Edit records inline without losing table context; slides smoothly in 200ms with backdrop and ESC dismissal.",
      },
      icon: <PanelRight size={15} />,
    },
    {
      id: "blk-forms",
      cat: "forms" as const,
      file: "components/ui/form-fields.tsx",
      badge: "AA+",
      title: { zh: "组合式输入、开关与校验", en: "Composable Inputs & Switches" },
      desc: {
        zh: "严格反相纯墨 Switch 与 Checkbox，搭配 Zinc-600 静音提示与高对比度内联错误提示。",
        en: "Inverted pure-ink switches and checkboxes with Zinc-600 AA muted guidance and inline alerts.",
      },
      icon: <Layers size={15} />,
    },
  ];

  const visibleBlocks = blocks.filter((b) => category === "all" || b.cat === category);

  return (
    <div
      style={{
        backgroundColor: "var(--shd-bg)",
        color: "var(--shd-ink)",
        fontFamily: "var(--shd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Minimalist Zinc Top Nav */}
      <header
        style={{
          backgroundColor: "var(--shd-bg)",
          borderColor: "var(--shd-border)",
        }}
        className="sticky top-0 z-20 border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <RegistryKitMark className="h-6 w-6" />
            <span className="text-sm font-semibold tracking-[-0.02em]">RegistryKit</span>
            <ShadcnBadge variant="secondary">Zinc · New-York</ShadcnBadge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ShadcnTabs
              ariaLabel="Radius preset"
              value={radiusPreset}
              onChange={setRadiusPreset}
              options={[
                { value: "4px", label: "4px" },
                { value: "6px", label: "6px (NY)" },
                { value: "8px", label: "8px" },
              ]}
            />
            <ShadcnButton variant="default" size="sm" style={{ borderRadius: radiusPreset }}>
              <span>{isZh ? "浏览积木" : "Browse Blocks"}</span>
              <ArrowRight size={13} />
            </ShadcnButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Hero Split: Copy-Paste Thesis + Live Inline ⌘K Preview */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <ShadcnBadge variant="outline">MIT · Copy-Paste Ownership</ShadcnBadge>
              <ShadcnBadge variant="success">WCAG 2.1 AA+</ShadcnBadge>
            </div>
            <h1 className="text-2xl leading-[1.15] font-bold tracking-[-0.03em] sm:text-3xl">
              {isZh
                ? "把源码拷贝进你的仓库，构建克制锐利的 Zinc 应用界面"
                : "Copy the code you own. Ship razor-clean Zinc application UIs."}
            </h1>
            <p
              style={{ color: "var(--shd-ink-muted)" }}
              className="max-w-xl text-sm leading-relaxed"
            >
              {isZh
                ? "非黑盒依赖包：将反相纯墨主按钮、1px 锌灰细线边框、New-York 6px/8px 圆角规范与 Command / DataTable / Sheet 组合式原语直接写入项目源码。"
                : "Not a black-box dependency: own every line of inverted pure-ink buttons, 1px zinc hairlines, New-York 6px/8px radii, and composable Command, DataTable, and Sheet primitives."}
            </p>

            {/* CLI Installer Bar */}
            <ShadcnCard style={{ borderRadius: radiusPreset }} className="overflow-hidden">
              <div
                style={{
                  backgroundColor: "var(--shd-bg-subtle)",
                  borderColor: "var(--shd-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2"
              >
                <ShadcnTabs
                  ariaLabel="Package manager"
                  value={pm}
                  onChange={setPm}
                  options={[
                    { value: "pnpm", label: "pnpm" },
                    { value: "npm", label: "npm" },
                    { value: "yarn", label: "yarn" },
                    { value: "bun", label: "bun" },
                  ]}
                />
                <ShadcnButton
                  variant="outline"
                  size="xs"
                  onClick={handleCopy}
                  style={{ borderRadius: radiusPreset }}
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy"}</span>
                </ShadcnButton>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto px-3.5 py-2.5 font-mono text-xs">
                <Terminal
                  size={13}
                  style={{ color: "var(--shd-ink-muted)" }}
                  className="shrink-0"
                />
                <code className="whitespace-nowrap">{cliCommand[pm]}</code>
              </div>
            </ShadcnCard>
          </div>

          {/* Interactive Inline ⌘K Command Box */}
          <ShadcnCard
            style={{
              borderRadius:
                radiusPreset === "4px" ? "6px" : radiusPreset === "6px" ? "10px" : "12px",
              boxShadow: "var(--shd-shadow-sm)",
            }}
            className="min-w-0 overflow-hidden lg:col-span-5"
          >
            <div
              style={{ borderColor: "var(--shd-border)" }}
              className="flex items-center gap-2 border-b px-3 py-2.5"
            >
              <Search size={14} style={{ color: "var(--shd-ink-muted)" }} className="shrink-0" />
              <input
                type="text"
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder={
                  isZh ? "试试搜索 sheet 或 table..." : "Filter commands (sheet, table)..."
                }
                style={{ color: "var(--shd-ink)", backgroundColor: "transparent" }}
                className="w-full min-w-0 text-xs outline-none"
              />
              <ShadcnKbd>⌘K</ShadcnKbd>
            </div>
            <div className="space-y-1 p-2">
              <div
                style={{ color: "var(--shd-ink-muted)" }}
                className="px-2 py-1 text-[11px] font-medium"
              >
                {isZh ? "快捷脚手架指令" : "Quick Block Generators"}
              </div>
              {quickCommands.length === 0 ? (
                <div style={{ color: "var(--shd-ink-muted)" }} className="py-5 text-center text-xs">
                  {isZh ? "无匹配命令" : "No matching command"}
                </div>
              ) : (
                quickCommands.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCmdQuery(item.meta.replace(".tsx", ""))}
                    style={{
                      backgroundColor: idx === 0 ? "var(--shd-bg-accent)" : "transparent",
                      borderRadius: radiusPreset,
                    }}
                    className="shd-ctrl shd-focus flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left text-xs hover:bg-[var(--shd-bg-accent)]"
                  >
                    <span className="min-w-0 truncate font-medium">{item.label}</span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      <span
                        style={{ color: "var(--shd-ink-muted)" }}
                        className="font-mono text-[10.5px]"
                      >
                        {item.meta}
                      </span>
                      <ShadcnKbd>{item.shortcut}</ShadcnKbd>
                    </span>
                  </button>
                ))
              )}
            </div>
          </ShadcnCard>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              label: isZh ? "亮色反相主按钮" : "Light Primary CTA",
              val: "16.97:1",
              sub: "#18181B / #FAFAFA",
            },
            {
              label: isZh ? "暗色反相主按钮" : "Dark Primary CTA",
              val: "19.06:1",
              sub: "#FAFAFA / #09090B",
            },
            {
              label: isZh ? "静音文字对比度" : "Muted Ink Floor",
              val: "5.81:1+",
              sub: "Zinc-600 L / Zinc-400 D",
            },
            {
              label: isZh ? "New-York 圆角" : "New-York Radius",
              val: radiusPreset,
              sub: "1px Zinc Hairline",
            },
          ].map((stat) => (
            <ShadcnCard
              key={stat.sub}
              style={{ borderRadius: radiusPreset }}
              className="space-y-1 p-3.5"
            >
              <div style={{ color: "var(--shd-ink-muted)" }} className="text-[11.5px] font-medium">
                {stat.label}
              </div>
              <div className="shd-tabular text-lg font-bold tracking-[-0.02em]">{stat.val}</div>
              <div
                style={{ color: "var(--shd-ink-muted)", fontFamily: "var(--shd-font-mono)" }}
                className="truncate text-[11px]"
              >
                {stat.sub}
              </div>
            </ShadcnCard>
          ))}
        </div>

        {/* Filterable Composable Block Catalog */}
        <section className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold tracking-[-0.02em]">
                {isZh ? "核心应用组合积木" : "Composable Application Blocks"}
              </h2>
              <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                {isZh
                  ? "当前所有卡片圆角实时响应上方 New-York 圆角调节器。"
                  : "All cards dynamically preview the active New-York radius preset above."}
              </p>
            </div>
            <ShadcnTabs
              ariaLabel="Block category"
              value={category}
              onChange={setCategory}
              options={[
                { value: "all", label: isZh ? "全部" : "All" },
                { value: "overlays", label: isZh ? "浮层与抽屉" : "Overlays" },
                { value: "tables", label: isZh ? "数据表" : "Tables" },
                { value: "forms", label: isZh ? "表单" : "Forms" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleBlocks.map((blk) => (
              <ShadcnCard
                key={blk.id}
                style={{ borderRadius: radiusPreset }}
                className="flex flex-col justify-between gap-3 p-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        style={{
                          backgroundColor: "var(--shd-bg-muted)",
                          borderRadius: radiusPreset,
                        }}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
                      >
                        {blk.icon}
                      </span>
                      <h3 className="truncate text-sm font-semibold">
                        {isZh ? blk.title.zh : blk.title.en}
                      </h3>
                    </div>
                    <ShadcnBadge variant="secondary">{blk.badge}</ShadcnBadge>
                  </div>
                  <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs leading-relaxed">
                    {isZh ? blk.desc.zh : blk.desc.en}
                  </p>
                </div>
                <div
                  style={{ borderColor: "var(--shd-border)" }}
                  className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                >
                  <code
                    style={{ color: "var(--shd-ink-muted)", fontFamily: "var(--shd-font-mono)" }}
                    className="truncate text-[11px]"
                  >
                    {blk.file}
                  </code>
                  <ShadcnButton
                    variant="outline"
                    size="xs"
                    style={{ borderRadius: radiusPreset }}
                    onClick={handleCopy}
                  >
                    {isZh ? "复制源码" : "Copy Source"}
                  </ShadcnButton>
                </div>
              </ShadcnCard>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
