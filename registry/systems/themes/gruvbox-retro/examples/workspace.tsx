import { ArrowUpDown, Disc, RotateCcw, Search, Terminal } from "lucide-react";
import * as React from "react";
import {
  GvxBadge,
  GvxButton,
  GvxGroovePicker,
  GvxIcon,
  GvxInput,
  GvxTabs,
  GvxTapeBuffer,
  gvxGrooveClass,
  type GvxCodeLine,
  type GvxGrooveId,
  type GvxLocale,
} from "../primitives";

type PackScope = "all" | "editor" | "terminal" | "shell";

interface VimPackEntry {
  id: string;
  scope: Exclude<PackScope, "all">;
  name: string;
  desc: { zh: string; en: string };
  loadMs: number;
  status: "loaded" | "lazy" | "outdated";
  snippet: GvxCodeLine[];
}

const VIM_PACKS: VimPackEntry[] = [
  {
    id: "gruvbox.nvim",
    scope: "editor",
    name: "gruvbox.nvim",
    desc: {
      zh: "核心 Lua 调色板与 LSP 语义高亮组",
      en: "Core Lua colorscheme & LSP semantic tokens",
    },
    loadMs: 0.92,
    status: "loaded",
    snippet: [
      { tokens: [{ text: "-- Core colorscheme mount", tone: "muted" }] },
      {
        tokens: [
          { text: "vim.o.background ", tone: "blue" },
          { text: "= ", tone: "muted" },
          { text: '"dark"', tone: "olive" },
        ],
      },
      {
        tokens: [
          { text: "vim.cmd", tone: "aqua" },
          { text: '("colorscheme gruvbox")', tone: "orange" },
        ],
      },
    ],
  },
  {
    id: "lualine-groove",
    scope: "editor",
    name: "lualine-groove",
    desc: {
      zh: "焦橙/橄榄绿分段状态条与 Git 差异统计",
      en: "Burnt-orange & olive segmented statusline",
    },
    loadMs: 1.45,
    status: "loaded",
    snippet: [
      { tokens: [{ text: "-- Statusline cassette ribbon", tone: "muted" }] },
      {
        tokens: [
          { text: "options ", tone: "blue" },
          { text: "= { theme = ", tone: "plain" },
          { text: '"gruvbox_dark"', tone: "olive" },
          { text: " }", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "alacritty-warm",
    scope: "terminal",
    name: "alacritty-warm",
    desc: {
      zh: "炭土背景与 16 色暖系 ANSI 终端配置",
      en: "Charcoal bg & 16-color warm ANSI mapping",
    },
    loadMs: 0.38,
    status: "lazy",
    snippet: [
      { tokens: [{ text: "# alacritty.toml", tone: "muted" }] },
      { tokens: [{ text: "[colors.primary]", tone: "yellow" }] },
      {
        tokens: [
          { text: "background ", tone: "blue" },
          { text: '= "#282828"  ', tone: "olive" },
          { text: "foreground ", tone: "blue" },
          { text: '= "#ebdbb2"', tone: "orange" },
        ],
      },
    ],
  },
  {
    id: "starship-c90",
    scope: "shell",
    name: "starship-c90",
    desc: {
      zh: "复古磁带风格 Shell 提示符与目录面包屑",
      en: "Analog tape shell prompt & git breadcrumbs",
    },
    loadMs: 2.18,
    status: "outdated",
    snippet: [
      { tokens: [{ text: "# starship.toml", tone: "muted" }] },
      {
        tokens: [
          { text: "palette ", tone: "blue" },
          { text: '= "gruvbox_dark"', tone: "olive" },
        ],
      },
      {
        tokens: [
          { text: "format  ", tone: "blue" },
          { text: '= "[ $directory ](bg:orange fg:hard)"', tone: "yellow" },
        ],
      },
    ],
  },
];

function toneForStatus(status: VimPackEntry["status"]) {
  if (status === "loaded") return "olive" as const;
  if (status === "lazy") return "yellow" as const;
  return "red" as const;
}

export default function GruvboxRetroWorkspace({ locale = "zh" }: { locale?: GvxLocale }) {
  const isZh = locale === "zh";
  const [groove, setGroove] = React.useState<GvxGrooveId>("orange");
  const [scope, setScope] = React.useState<PackScope>("all");
  const [query, setQuery] = React.useState("");
  const [sortFastFirst, setSortFastFirst] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState<string>("gruvbox.nvim");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIM_PACKS.filter((p) => {
      if (scope !== "all" && p.scope !== scope) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.desc.zh.toLowerCase().includes(q) ||
        p.desc.en.toLowerCase().includes(q)
      );
    }).sort((a, b) => (sortFastFirst ? a.loadMs - b.loadMs : b.loadMs - a.loadMs));
  }, [scope, query, sortFastFirst]);

  const activePack = filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className={`gvx-root ${gvxGrooveClass(groove)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-10">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="gvx-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--gvx-accent-text)]">
              GROOVETAPE WORKBENCH · PLUGIN MANIFEST
            </div>
            <h1 className="gvx-display mt-0.5 text-2xl font-bold text-[var(--gvx-ink)] sm:text-3xl">
              {isZh ? "Vim 与终端复古槽带工作台" : "Vim & Terminal Groove Workbench"}
            </h1>
          </div>
          <GvxGroovePicker value={groove} onChange={setGroove} locale={locale} />
        </header>

        {/* Filter & Search Bar */}
        <div className="gvx-card mb-6 flex flex-col gap-3 p-4 md:flex-row md:items-end md:justify-between">
          <GvxTabs<PackScope>
            value={scope}
            onChange={setScope}
            options={[
              { value: "all", label: isZh ? "全部" : "ALL", count: String(VIM_PACKS.length) },
              { value: "editor", label: isZh ? "编辑器" : "EDITOR", count: "2" },
              { value: "terminal", label: isZh ? "终端" : "TERM", count: "1" },
              { value: "shell", label: "SHELL", count: "1" },
            ]}
          />

          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 md:max-w-md md:justify-end">
            <div className="min-w-0 flex-1">
              <GvxInput
                aria-label={isZh ? "筛选插件或终端模块" : "Filter plugins or terminal modules"}
                placeholder={isZh ? "搜索 gruvbox / lualine..." : "Search gruvbox / lualine..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                mono
              />
            </div>
            <GvxButton size="sm" variant="surface" onClick={() => setSortFastFirst((v) => !v)}>
              <GvxIcon icon={ArrowUpDown} size="xs" />
              <span>
                {sortFastFirst ? (isZh ? "耗时升序" : "Fastest") : isZh ? "耗时降序" : "Slowest"}
              </span>
            </GvxButton>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="gvx-card flex flex-col items-center justify-center px-6 py-14 text-center">
            <GvxIcon icon={Search} size="lg" className="mb-3 text-[var(--gvx-accent-text)]" />
            <h2 className="gvx-display text-xl font-bold text-[var(--gvx-ink)]">
              {isZh ? "未找到匹配的复古槽带模块" : "No Groove Modules Match Your Query"}
            </h2>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--gvx-ink-sub)]">
              {isZh
                ? "请重置分组标签或清空关键词，恢复完整的 Neovim、Alacritty 与 Starship 模块表。"
                : "Clear your search filter to inspect the complete Neovim, Alacritty, and Starship manifest."}
            </p>
            <GvxButton
              size="sm"
              variant="accent"
              className="mt-5"
              onClick={() => {
                setScope("all");
                setQuery("");
              }}
            >
              <GvxIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "一键重置筛选" : "Reset Filters"}</span>
            </GvxButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="gvx-card min-w-0 overflow-hidden lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[var(--gvx-border)] bg-[var(--gvx-bg-hard)] px-4 py-2.5">
                <span className="gvx-mono text-[11px] font-bold text-[var(--gvx-ink)]">
                  {isZh ? `模块清册 (${filtered.length})` : `MODULE MANIFEST (${filtered.length})`}
                </span>
                <GvxBadge tone="accent">
                  <GvxIcon icon={Terminal} size="xs" />
                  <span>LAZY.NVIM</span>
                </GvxBadge>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="gvx-mono border-b border-[var(--gvx-border)] bg-[var(--gvx-bg-surface)] text-[10px] uppercase text-[var(--gvx-ink-muted)]">
                      <th className="px-4 py-2.5 font-bold">{isZh ? "模块名" : "Module"}</th>
                      <th className="px-4 py-2.5 font-bold">{isZh ? "说明" : "Description"}</th>
                      <th className="px-4 py-2.5 text-right font-bold">
                        {isZh ? "启动耗时" : "Load"}
                      </th>
                      <th className="px-4 py-2.5 font-bold">{isZh ? "状态" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((item) => {
                      const active = activePack?.id === item.id;
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          style={{
                            backgroundColor: active ? "var(--gvx-accent-soft)" : "transparent",
                          }}
                          className="gvx-transition cursor-pointer border-b border-[var(--gvx-border-faint)] hover:bg-[var(--gvx-bg-surface)]"
                        >
                          <td className="gvx-mono px-4 py-3 font-bold text-[var(--gvx-accent-text)]">
                            {item.name}
                          </td>
                          <td className="px-4 py-3 text-[var(--gvx-ink)]">
                            {isZh ? item.desc.zh : item.desc.en}
                          </td>
                          <td className="gvx-mono px-4 py-3 text-right text-[var(--gvx-ink-sub)]">
                            {item.loadMs.toFixed(2)}ms
                          </td>
                          <td className="px-4 py-3">
                            <GvxBadge tone={toneForStatus(item.status)}>
                              {item.status.toUpperCase()}
                            </GvxBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-5">
              {activePack ? (
                <>
                  <div className="gvx-card p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <GvxBadge tone="yellow">
                        <GvxIcon icon={Disc} size="xs" />
                        <span>{activePack.scope.toUpperCase()}</span>
                      </GvxBadge>
                      <GvxBadge tone={toneForStatus(activePack.status)}>
                        {activePack.status.toUpperCase()}
                      </GvxBadge>
                    </div>
                    <h2 className="gvx-display text-lg font-bold text-[var(--gvx-ink)]">
                      {activePack.name}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--gvx-ink-sub)]">
                      {isZh ? activePack.desc.zh : activePack.desc.en}
                    </p>
                  </div>

                  <GvxTapeBuffer
                    filename={activePack.name}
                    vimMode="NORMAL"
                    badge={`${activePack.loadMs.toFixed(2)}MS`}
                    lines={activePack.snippet}
                    footerText="groovetape · verified port"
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
