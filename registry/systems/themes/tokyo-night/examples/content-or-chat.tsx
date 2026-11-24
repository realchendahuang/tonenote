import { FileCode2, Play, Search, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import {
  TknBadge,
  TknButton,
  TknIcon,
  TknInput,
  TknLspWindow,
  TknSkylinePicker,
  TknToggle,
  tknSkylineClass,
  type TknCodeLine,
  type TknLocale,
  type TknSkylineId,
} from "../primitives";

interface DotfileEntry {
  id: string;
  path: string;
  tag: string;
  lines: TknCodeLine[];
}

const DOTFILES: DotfileEntry[] = [
  {
    id: "init",
    path: "~/.config/nvim/init.lua",
    tag: "BOOTSTRAP",
    lines: [
      { tokens: [{ text: "-- YoruGrid Neovim Bootstrap (Night / Storm / Day)", tone: "muted" }] },
      {
        tokens: [
          { text: "local ", tone: "violet" },
          { text: "tokyonight ", tone: "plain" },
          { text: "= ", tone: "muted" },
          { text: "require", tone: "blue" },
          { text: '("tokyonight")', tone: "green" },
        ],
      },
      {
        active: true,
        tokens: [
          { text: "tokyonight.", tone: "plain" },
          { text: "setup", tone: "blue" },
          { text: "({ style = ", tone: "plain" },
          { text: '"storm"', tone: "amber" },
          { text: ", transparent = ", tone: "plain" },
          { text: "false", tone: "amber" },
          { text: " })", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "vim.cmd.", tone: "teal" },
          { text: "colorscheme", tone: "blue" },
          { text: '("tokyonight")', tone: "green" },
        ],
      },
    ],
  },
  {
    id: "lualine",
    path: "lua/plugins/lualine.lua",
    tag: "STATUSLINE",
    lines: [
      { tokens: [{ text: "-- Commuter-Rail Statusline Setup", tone: "muted" }] },
      {
        tokens: [
          { text: "return ", tone: "violet" },
          { text: "{", tone: "plain" },
        ],
      },
      {
        active: true,
        tokens: [
          { text: "  theme ", tone: "teal" },
          { text: '= "tokyonight"', tone: "green" },
          { text: ", section_separators = ", tone: "plain" },
          { text: '""', tone: "amber" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  sections ", tone: "teal" },
          { text: "= { lualine_a = { ", tone: "plain" },
          { text: '"mode"', tone: "green" },
          { text: " }, lualine_b = { ", tone: "plain" },
          { text: '"branch"', tone: "cyan" },
          { text: " } },", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
  {
    id: "telescope",
    path: "lua/plugins/telescope.lua",
    tag: "FINDER",
    lines: [
      { tokens: [{ text: "-- Borderless Storm Telescope Palette", tone: "muted" }] },
      {
        tokens: [
          { text: "require", tone: "blue" },
          { text: '("telescope").', tone: "plain" },
          { text: "setup", tone: "blue" },
          { text: "({", tone: "plain" },
        ],
      },
      {
        active: true,
        tokens: [
          { text: "  defaults ", tone: "teal" },
          { text: '= { prompt_prefix = "❯ ", selection_caret = "▸ " },', tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "  pickers ", tone: "teal" },
          { text: '= { find_files = { theme = "dropdown" } },', tone: "amber" },
        ],
      },
      { tokens: [{ text: "})", tone: "plain" }] },
    ],
  },
  {
    id: "keymaps",
    path: "lua/config/keymaps.lua",
    tag: "KEYMAPS",
    lines: [
      { tokens: [{ text: "-- Fast split navigation & Telescope bindings", tone: "muted" }] },
      {
        tokens: [
          { text: "local ", tone: "violet" },
          { text: "map ", tone: "plain" },
          { text: "= vim.keymap.set", tone: "cyan" },
        ],
      },
      {
        active: true,
        tokens: [
          { text: 'map("n", "<leader>ff", ', tone: "plain" },
          { text: '"<cmd>Telescope find_files<cr>"', tone: "green" },
          { text: ")", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: 'map("n", "<leader>xx", ', tone: "plain" },
          { text: '"<cmd>Trouble diagnostics toggle<cr>"', tone: "amber" },
          { text: ")", tone: "plain" },
        ],
      },
    ],
  },
];

export default function TokyoNightContent({ locale = "zh" }: { locale?: TknLocale }) {
  const isZh = locale === "zh";
  const [skyline, setSkyline] = React.useState<TknSkylineId>("blue");
  const [fuzzyQuery, setFuzzyQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("init");
  const [highlightActive, setHighlightActive] = React.useState(true);
  const [syncLog, setSyncLog] = React.useState<string[]>([
    ":Lazy sync · folke/tokyonight.nvim (a487f2) — up to date (12ms)",
    ":Lazy sync · nvim-telescope/telescope.nvim (c91e04) — compiled (18ms)",
  ]);

  const matches = React.useMemo(() => {
    const q = fuzzyQuery.trim().toLowerCase();
    if (!q) return DOTFILES;
    return DOTFILES.filter(
      (f) => f.path.toLowerCase().includes(q) || f.tag.toLowerCase().includes(q)
    );
  }, [fuzzyQuery]);

  const current = matches.find((f) => f.id === selectedId) ?? matches[0] ?? DOTFILES[0];
  const lines = highlightActive
    ? current.lines
    : current.lines.map((l) => ({ ...l, active: false }));

  const runLazySync = () => {
    setSyncLog((prev) => [
      ...prev.slice(-4),
      `:Lazy sync --file=${current.id}.lua --skyline=${skyline} · 4 plugins synced in 14ms`,
    ]);
  };

  return (
    <div className={`tkn-root ${tknSkylineClass(skyline)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1180px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        <header className="tkn-card flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="min-w-0">
            <div className="tkn-mono flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.12em] text-[var(--tkn-accent-text)] uppercase">
              <TknIcon icon={Sparkles} size="xs" />
              <span>TELESCOPE PICKER &amp; LAZY.NVIM</span>
            </div>
            <h1 className="tkn-display mt-1 text-2xl font-bold text-[var(--tkn-ink)]">
              {isZh ? "Telescope 模糊检索与分屏缓冲室" : "Telescope Fuzzy Picker & Split Buffers"}
            </h1>
          </div>
          <TknSkylinePicker value={skyline} onChange={setSkyline} locale={locale} />
        </header>

        {/* Interactive Telescope Split Workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Telescope Fuzzy Prompt & Results */}
          <aside className="tkn-surface flex min-w-0 flex-col justify-between space-y-4 p-4 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="tkn-mono flex items-center gap-1.5 text-xs font-semibold text-[var(--tkn-accent-text)]">
                  <TknIcon icon={Search} size="xs" />
                  <span>Telescope find_files</span>
                </span>
                <TknBadge tone="teal">
                  {matches.length} / {DOTFILES.length}
                </TknBadge>
              </div>

              <TknInput
                aria-label={isZh ? "模糊检索配置文件" : "Fuzzy filter dotfiles"}
                placeholder={
                  isZh ? "输入 lua、lualine 或 keymaps..." : "Type lua, lualine, keymaps..."
                }
                value={fuzzyQuery}
                onChange={(e) => setFuzzyQuery(e.target.value)}
              />

              <div className="space-y-1.5">
                {matches.map((entry) => {
                  const sel = current.id === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setSelectedId(entry.id)}
                      className={[
                        "tkn-transition flex w-full cursor-pointer items-center justify-between gap-2 rounded-[6px] border px-3 py-2 text-left text-xs",
                        sel
                          ? "border-[var(--tkn-accent)] bg-[var(--tkn-bg-storm)] font-semibold text-[var(--tkn-ink)]"
                          : "border-[var(--tkn-border)] bg-[var(--tkn-bg-deep)] text-[var(--tkn-ink-sub)] hover:border-[var(--tkn-border-strong)]",
                      ].join(" ")}
                    >
                      <span className="tkn-mono flex min-w-0 items-center gap-2 truncate">
                        <TknIcon
                          icon={FileCode2}
                          size="xs"
                          className={sel ? "text-[var(--tkn-accent-text)]" : ""}
                        />
                        <span className="truncate">{entry.path}</span>
                      </span>
                      <span className="tkn-mono shrink-0 text-[10px] text-[var(--tkn-ink-muted)]">
                        {entry.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--tkn-border)] pt-3">
              <span className="text-xs font-medium text-[var(--tkn-ink)]">
                {isZh ? "高亮当前编辑行 (#292E42)" : "Cursorline Highlight (#292E42)"}
              </span>
              <TknToggle
                checked={highlightActive}
                onChange={setHighlightActive}
                ariaLabel={isZh ? "高亮当前编辑行 (#292E42)" : "Cursorline Highlight (#292E42)"}
              />
            </div>
          </aside>

          {/* Right Live Buffer Preview + :Lazy Sync Output */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <TknLspWindow
              filename={current.path}
              badge={current.tag}
              lines={lines}
              footer={
                <div className="tkn-mono flex items-center justify-between text-[10.5px] text-[var(--tkn-ink-muted)]">
                  <span>UTF-8 · JetBrains Mono · lua_ls</span>
                  <span className="text-[var(--tkn-teal-text)]">ATTACHED</span>
                </div>
              }
            />

            <div className="tkn-card space-y-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="tkn-mono flex items-center gap-1.5 text-xs font-semibold text-[var(--tkn-teal-text)]">
                  <TknIcon icon={Terminal} size="xs" />
                  <span>{isZh ? ":Lazy 插件同步日志" : ":Lazy Plugin Sync Log"}</span>
                </span>
                <TknButton size="sm" variant="accent" onClick={runLazySync}>
                  <TknIcon icon={Play} size="xs" />
                  <span>{isZh ? "执行 :Lazy sync" : "Run :Lazy sync"}</span>
                </TknButton>
              </div>
              <div className="tkn-mono space-y-1.5 rounded-[6px] border border-[var(--tkn-border)] bg-[var(--tkn-bg-deep)] p-3 text-[11px] leading-relaxed">
                {syncLog.map((line, idx) => (
                  <div key={idx} className="text-[var(--tkn-green-text)]">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
