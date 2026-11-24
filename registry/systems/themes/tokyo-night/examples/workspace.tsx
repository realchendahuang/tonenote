import { Activity, ArrowUpDown, RotateCcw, Search, Terminal } from "lucide-react";
import * as React from "react";
import {
  TknBadge,
  TknButton,
  TknIcon,
  TknInput,
  TknLspWindow,
  TknSkylinePicker,
  TknTabs,
  tknSkylineClass,
  type TknCodeLine,
  type TknLocale,
  type TknSkylineId,
} from "../primitives";

type LspGroup = "all" | "lsp" | "ui" | "syntax";

interface LspPluginRow {
  id: string;
  group: Exclude<LspGroup, "all">;
  name: string;
  desc: { zh: string; en: string };
  latencyMs: number;
  health: "ok" | "warn" | "error";
  capture: TknCodeLine[];
}

const LSP_ROWS: LspPluginRow[] = [
  {
    id: "lua_ls",
    group: "lsp",
    name: "lua_ls · lazydev",
    desc: {
      zh: "Neovim 运行时类型推断与配置自动补全",
      en: "Neovim runtime type hints & completion",
    },
    latencyMs: 3.4,
    health: "ok",
    capture: [
      { tokens: [{ text: "-- @lsp.type.function.lua highlight", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "hl[", tone: "plain" },
          { text: '"@function"', tone: "green" },
          { text: "] = { fg = ", tone: "plain" },
          { text: '"#7aa2f7"', tone: "blue" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "vtsls",
    group: "lsp",
    name: "vtsls · typescript",
    desc: {
      zh: "TypeScript 语义符号与增量诊断服务",
      en: "TypeScript semantic tokens & diagnostics",
    },
    latencyMs: 8.2,
    health: "ok",
    capture: [
      { tokens: [{ text: "-- @type.typescript highlight", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "hl[", tone: "plain" },
          { text: '"@type"', tone: "green" },
          { text: "] = { fg = ", tone: "plain" },
          { text: '"#7dcfff"', tone: "cyan" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "telescope",
    group: "ui",
    name: "telescope.nvim",
    desc: {
      zh: "Storm 浮层检索器与模糊匹配高亮",
      en: "Storm floating fuzzy finder & borderless UI",
    },
    latencyMs: 1.9,
    health: "warn",
    capture: [
      { tokens: [{ text: "-- TelescopePromptBorder override", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "hl.TelescopeNormal ", tone: "teal" },
          { text: "= { bg = ", tone: "plain" },
          { text: '"#24283b"', tone: "amber" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "rust_analyzer",
    group: "syntax",
    name: "rust_analyzer",
    desc: { zh: "宏展开内嵌提示与借用检查诊断", en: "Macro inlay hints & borrow-checker alerts" },
    latencyMs: 19.6,
    health: "error",
    capture: [
      { tokens: [{ text: "-- DiagnosticError capture", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "hl.DiagnosticError ", tone: "rose" },
          { text: "= { fg = ", tone: "plain" },
          { text: '"#f7768e"', tone: "rose" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "gitsigns",
    group: "ui",
    name: "gitsigns.nvim",
    desc: {
      zh: "行号槽增删改色带与内联 Blame",
      en: "Sign-column git gutter markers & inline blame",
    },
    latencyMs: 1.1,
    health: "ok",
    capture: [
      { tokens: [{ text: "-- GitSigns gutter spectrum", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "hl.GitSignsAdd ", tone: "green" },
          { text: '= { fg = "#9ece6a" }', tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "treesitter",
    group: "syntax",
    name: "nvim-treesitter",
    desc: {
      zh: "增量语法树高亮与文本对象导航",
      en: "Incremental AST highlight & text-object queries",
    },
    latencyMs: 2.7,
    health: "ok",
    capture: [
      { tokens: [{ text: "-- Treesitter keyword italic rule", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: 'hl["@keyword"] ', tone: "violet" },
          { text: '= { fg = "#bb9af7", italic = true }', tone: "plain" },
        ],
      },
    ],
  },
];

function toneForHealth(h: LspPluginRow["health"]) {
  if (h === "ok") return "teal" as const;
  if (h === "warn") return "amber" as const;
  return "rose" as const;
}

export default function TokyoNightWorkspace({ locale = "zh" }: { locale?: TknLocale }) {
  const isZh = locale === "zh";
  const [skyline, setSkyline] = React.useState<TknSkylineId>("blue");
  const [group, setGroup] = React.useState<LspGroup>("all");
  const [query, setQuery] = React.useState("");
  const [fastFirst, setFastFirst] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState<string>("lua_ls");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return LSP_ROWS.filter((row) => {
      if (group !== "all" && row.group !== group) return false;
      if (!q) return true;
      return (
        row.name.toLowerCase().includes(q) ||
        row.desc.zh.toLowerCase().includes(q) ||
        row.desc.en.toLowerCase().includes(q)
      );
    }).sort((a, b) => (fastFirst ? a.latencyMs - b.latencyMs : b.latencyMs - a.latencyMs));
  }, [group, query, fastFirst]);

  const active = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  const resetAll = () => {
    setGroup("all");
    setQuery("");
  };

  return (
    <div className={`tkn-root ${tknSkylineClass(skyline)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        <header className="tkn-card flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="min-w-0">
            <div className="tkn-mono flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.12em] text-[var(--tkn-accent-text)] uppercase">
              <TknIcon icon={Activity} size="xs" />
              <span>YORUGRID LSP TELEMETRY</span>
            </div>
            <h1 className="tkn-display mt-1 text-2xl font-bold text-[var(--tkn-ink)]">
              {isZh ? "LSP 语言服务与插件响应矩阵" : "LSP Server & Plugin Latency Matrix"}
            </h1>
          </div>
          <TknSkylinePicker value={skyline} onChange={setSkyline} locale={locale} />
        </header>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <TknTabs<LspGroup>
            value={group}
            onChange={setGroup}
            options={[
              { value: "all", label: isZh ? "全部服务" : "All", count: String(LSP_ROWS.length) },
              { value: "lsp", label: "LSP", count: "2" },
              { value: "ui", label: isZh ? "界面插件" : "UI", count: "2" },
              { value: "syntax", label: isZh ? "语法引擎" : "Syntax", count: "2" },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2">
            <div className="w-full sm:w-64">
              <TknInput
                aria-label={isZh ? "检索 LSP 或插件" : "Search plugins"}
                placeholder={isZh ? "检索插件名或功能..." : "Filter plugin or server..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <TknButton size="sm" variant="surface" onClick={() => setFastFirst((v) => !v)}>
              <TknIcon icon={ArrowUpDown} size="xs" />
              <span>
                {fastFirst ? (isZh ? "耗时升序" : "Fastest") : isZh ? "耗时降序" : "Slowest"}
              </span>
            </TknButton>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="tkn-card flex flex-col items-center gap-3 p-12 text-center">
            <TknIcon icon={Search} size="lg" className="text-[var(--tkn-accent-text)]" />
            <h2 className="tkn-display text-lg font-bold text-[var(--tkn-ink)]">
              {isZh ? "未找到匹配的 Neovim 服务" : "No Matching LSP Services"}
            </h2>
            <p className="max-w-md text-xs text-[var(--tkn-ink-muted)]">
              {isZh
                ? "请清除关键词或一键恢复所有已挂载的语言服务。"
                : "Clear your query or restore the full attached server list."}
            </p>
            <TknButton variant="accent" onClick={resetAll}>
              <TknIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset Filters"}</span>
            </TknButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <section className="tkn-card min-w-0 overflow-hidden lg:col-span-7">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--tkn-border)] bg-[var(--tkn-bg-deep)] text-[10.5px] tracking-[0.1em] text-[var(--tkn-ink-muted)] uppercase">
                      <th className="tkn-mono px-4 py-3 font-semibold">
                        {isZh ? "服务" : "Server"}
                      </th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "职责" : "Role"}</th>
                      <th className="tkn-mono px-4 py-3 text-right font-semibold">
                        {isZh ? "启动" : "Startup"}
                      </th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "状态" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--tkn-border-faint)]">
                    {filtered.map((row) => {
                      const sel = active?.id === row.id;
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          className={[
                            "tkn-transition cursor-pointer",
                            sel ? "bg-[var(--tkn-bg-storm)]" : "hover:bg-[var(--tkn-bg-surface)]",
                          ].join(" ")}
                        >
                          <td className="tkn-mono px-4 py-3 font-semibold text-[var(--tkn-accent-text)]">
                            {row.name}
                          </td>
                          <td className="px-4 py-3 text-[var(--tkn-ink-sub)]">
                            {isZh ? row.desc.zh : row.desc.en}
                          </td>
                          <td className="tkn-mono px-4 py-3 text-right text-[var(--tkn-ink)]">
                            {row.latencyMs.toFixed(1)} ms
                          </td>
                          <td className="px-4 py-3">
                            <TknBadge tone={toneForHealth(row.health)}>
                              {row.health.toUpperCase()}
                            </TknBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {active ? (
              <aside className="min-w-0 space-y-4 lg:col-span-5">
                <div className="tkn-card space-y-2.5 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="tkn-mono flex items-center gap-1.5 text-xs font-semibold text-[var(--tkn-accent-text)]">
                      <TknIcon icon={Terminal} size="xs" />
                      {active.name}
                    </span>
                    <TknBadge tone={toneForHealth(active.health)}>
                      {active.latencyMs.toFixed(1)} ms
                    </TknBadge>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--tkn-ink-sub)]">
                    {isZh ? active.desc.zh : active.desc.en}
                  </p>
                </div>

                <TknLspWindow
                  filename={`highlights/${active.id}.lua`}
                  badge={active.group.toUpperCase()}
                  lines={active.capture}
                />
              </aside>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
