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
    name: "lua_ls · neodev",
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
          { text: '"#f88298"', tone: "rose" },
          { text: " }", tone: "plain" },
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

  const activeRow = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className={`tkn-root ${tknSkylineClass(skyline)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-10">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="tkn-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--tkn-accent-text)]">
              YORUGRID TELEMETRY · LSP & HIGHLIGHT MATRIX
            </div>
            <h1 className="tkn-display mt-0.5 text-2xl font-bold text-[var(--tkn-ink)] sm:text-3xl">
              {isZh ? "LSP 诊断延迟与高亮组工作台" : "LSP Diagnostics & Highlight Matrix"}
            </h1>
          </div>
          <TknSkylinePicker value={skyline} onChange={setSkyline} locale={locale} />
        </header>

        <div className="tkn-card mb-6 flex flex-col gap-3 p-4 md:flex-row md:items-end md:justify-between">
          <TknTabs<LspGroup>
            value={group}
            onChange={setGroup}
            options={[
              { value: "all", label: isZh ? "全部" : "ALL", count: String(LSP_ROWS.length) },
              { value: "lsp", label: "LSP", count: "2" },
              { value: "ui", label: "UI", count: "1" },
              { value: "syntax", label: isZh ? "语法" : "SYNTAX", count: "1" },
            ]}
          />

          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 md:max-w-md md:justify-end">
            <div className="min-w-0 flex-1">
              <TknInput
                aria-label={isZh ? "筛选 LSP 或插件名称" : "Filter LSP server or plugin"}
                placeholder={isZh ? "搜索 lua_ls / telescope..." : "Search lua_ls / telescope..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                mono
              />
            </div>
            <TknButton size="sm" variant="surface" onClick={() => setFastFirst((v) => !v)}>
              <TknIcon icon={ArrowUpDown} size="xs" />
              <span>
                {fastFirst ? (isZh ? "延迟升序" : "Fastest") : isZh ? "延迟降序" : "Slowest"}
              </span>
            </TknButton>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="tkn-card flex flex-col items-center justify-center px-6 py-14 text-center">
            <TknIcon icon={Search} size="lg" className="mb-3 text-[var(--tkn-accent-text)]" />
            <h2 className="tkn-display text-xl font-bold text-[var(--tkn-ink)]">
              {isZh ? "未找到匹配的 LSP 节点或插件" : "No LSP Servers Match Your Filter"}
            </h2>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--tkn-ink-sub)]">
              {isZh
                ? "请重置分组与检索词，恢复完整的 Neovim 语言服务与高亮捕获矩阵。"
                : "Reset filters to restore the full Neovim LSP and highlight group table."}
            </p>
            <TknButton
              size="sm"
              variant="accent"
              className="mt-5"
              onClick={() => {
                setGroup("all");
                setQuery("");
              }}
            >
              <TknIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置全部筛选" : "Reset All Filters"}</span>
            </TknButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="tkn-card min-w-0 overflow-hidden lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[var(--tkn-border)] bg-[var(--tkn-bg-deep)] px-4 py-2.5">
                <span className="tkn-mono text-[11px] font-semibold text-[var(--tkn-ink)]">
                  {isZh ? `活跃服务 (${filtered.length})` : `ACTIVE SERVERS (${filtered.length})`}
                </span>
                <TknBadge tone="accent">
                  <TknIcon icon={Activity} size="xs" />
                  <span>NVIM LSP</span>
                </TknBadge>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="tkn-mono border-b border-[var(--tkn-border)] bg-[var(--tkn-bg-surface)] text-[10px] uppercase text-[var(--tkn-ink-muted)]">
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "节点" : "Server"}</th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "职责" : "Role"}</th>
                      <th className="px-4 py-2.5 text-right font-semibold">
                        {isZh ? "延迟" : "P95"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "健康度" : "Health"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => {
                      const active = activeRow?.id === row.id;
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          style={{
                            backgroundColor: active ? "var(--tkn-bg-storm)" : "transparent",
                          }}
                          className="tkn-transition cursor-pointer border-b border-[var(--tkn-border-faint)] hover:bg-[var(--tkn-bg-surface)]"
                        >
                          <td className="tkn-mono px-4 py-3 font-semibold text-[var(--tkn-accent-text)]">
                            {row.name}
                          </td>
                          <td className="px-4 py-3 text-[var(--tkn-ink)]">
                            {isZh ? row.desc.zh : row.desc.en}
                          </td>
                          <td className="tkn-mono px-4 py-3 text-right text-[var(--tkn-ink-sub)]">
                            {row.latencyMs.toFixed(1)}ms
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
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-5">
              {activeRow ? (
                <>
                  <div className="tkn-card p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <TknBadge tone="violet">
                        <TknIcon icon={Terminal} size="xs" />
                        <span>{activeRow.group.toUpperCase()}</span>
                      </TknBadge>
                      <TknBadge tone={toneForHealth(activeRow.health)}>
                        {activeRow.health.toUpperCase()}
                      </TknBadge>
                    </div>
                    <h2 className="tkn-display text-lg font-bold text-[var(--tkn-ink)]">
                      {activeRow.name}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--tkn-ink-sub)]">
                      {isZh ? activeRow.desc.zh : activeRow.desc.en}
                    </p>
                  </div>

                  <TknLspWindow
                    filename={`highlights/${activeRow.id}.lua`}
                    badge={`${activeRow.latencyMs.toFixed(1)}MS`}
                    lines={activeRow.capture}
                  />
                </>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
