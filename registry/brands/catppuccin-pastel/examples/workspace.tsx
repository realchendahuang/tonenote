import {
  Check,
  Code2,
  Cpu,
  FileCode2,
  FolderGit2,
  GitBranch,
  Layers,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CtpAccentPicker,
  CtpBadge,
  CtpButton,
  CtpCodeWindow,
  CtpIcon,
  CtpInput,
  CtpTabs,
  ctpAccentClass,
  type CtpAccentId,
  type CtpCodeLine,
  type CtpLocale,
} from "../primitives";

type PortCategory = "all" | "editor" | "terminal" | "shell" | "queued";

interface DotfilePort {
  id: string;
  name: string;
  category: "editor" | "terminal" | "shell";
  file: string;
  version: string;
  tone: "mauve" | "peach" | "sapphire" | "green";
  summary: { zh: string; en: string };
  snippet: (accent: CtpAccentId) => CtpCodeLine[];
}

const DOTFILE_PORTS: DotfilePort[] = [
  {
    id: "nvim",
    name: "Neovim",
    category: "editor",
    file: "lua/plugins/catppuccin.lua",
    version: "v2.8.1",
    tone: "mauve",
    summary: {
      zh: "完整 Treesitter、LSP 语义 Token 与浮窗柔光边框。",
      en: "Full Treesitter, LSP semantic tokens, and soft floating window borders.",
    },
    snippet: (accent) => [
      { tokens: [{ text: "return {", tone: "mauve" }] },
      {
        tokens: [
          { text: "  flavour", tone: "lavender" },
          { text: " = ", tone: "muted" },
          { text: '"auto"', tone: "green" },
          { text: ", -- mocha / latte", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  accent", tone: "lavender" },
          { text: " = ", tone: "muted" },
          { text: `"${accent}"`, tone: "accent" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  dim_inactive", tone: "lavender" },
          { text: " = { ", tone: "plain" },
          { text: "enabled", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: "true", tone: "peach" },
          { text: " },", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "mauve" }] },
    ],
  },
  {
    id: "ghostty",
    name: "Ghostty",
    category: "terminal",
    file: "~/.config/ghostty/config",
    version: "v1.4.0",
    tone: "peach",
    summary: {
      zh: "GPU 加速终端官方 Mocha/Latte 16 色与柔和选中背景。",
      en: "Official Mocha & Latte 16-color ANSI tuning with gentle selection fill.",
    },
    snippet: (accent) => [
      { tokens: [{ text: "# Ghostty soothing pastel config", tone: "muted" }] },
      {
        tokens: [
          { text: "theme", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: "dark:catppuccin-mocha,light:catppuccin-latte", tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "font-family", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: "JetBrains Mono", tone: "peach" },
        ],
      },
      {
        tokens: [
          { text: "cursor-style", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: `block  # accent=${accent}`, tone: "accent" },
        ],
      },
    ],
  },
  {
    id: "starship",
    name: "Starship Prompt",
    category: "shell",
    file: "~/.config/starship.toml",
    version: "v1.21",
    tone: "sapphire",
    summary: {
      zh: "圆角胶囊提示符，清晰呈现目录、Git 分支与运行时版本。",
      en: "Rounded pastel prompt pills for directories, Git branches, and runtimes.",
    },
    snippet: (accent) => [
      {
        tokens: [
          { text: "palette", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: '"catppuccin_mocha"', tone: "green" },
        ],
      },
      { tokens: [{ text: "[directory]", tone: "mauve" }] },
      {
        tokens: [
          { text: "style", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: `"bold ${accent}"`, tone: "accent" },
        ],
      },
      {
        tokens: [
          { text: "truncation_length", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: "3", tone: "peach" },
        ],
      },
    ],
  },
  {
    id: "tmux",
    name: "Tmux Status",
    category: "terminal",
    file: "~/.tmux.conf",
    version: "v3.1.2",
    tone: "green",
    summary: {
      zh: "Mantle 暗底状态栏配柔彩会话标签，零刺眼高饱和色块。",
      en: "Mantle statusline with soft rounded window chips and calm active tab tint.",
    },
    snippet: (accent) => [
      {
        tokens: [
          { text: "set ", tone: "mauve" },
          { text: "-g @catppuccin_flavor ", tone: "sapphire" },
          { text: "'mocha'", tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "set ", tone: "mauve" },
          { text: "-g @catppuccin_window_status_style ", tone: "sapphire" },
          { text: "'rounded'", tone: "peach" },
        ],
      },
      {
        tokens: [
          { text: "set ", tone: "mauve" },
          { text: "-g @lattebox_accent ", tone: "sapphire" },
          { text: `'${accent}'`, tone: "accent" },
        ],
      },
    ],
  },
  {
    id: "delta",
    name: "Git Delta",
    category: "shell",
    file: "~/.gitconfig",
    version: "v0.18",
    tone: "mauve",
    summary: {
      zh: "薄荷绿与柔绯红双栏 Diff 对比，评审大段 PR 不易视觉疲劳。",
      en: "Soft green additions and rose-red removals for low-strain side-by-side diffs.",
    },
    snippet: (accent) => [
      { tokens: [{ text: "[delta]", tone: "mauve" }] },
      {
        tokens: [
          { text: "  features", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: "catppuccin-mocha", tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "  side-by-side", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: "true", tone: "peach" },
        ],
      },
      {
        tokens: [
          { text: "  hunk-header-style", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: `"${accent} bold"`, tone: "accent" },
        ],
      },
    ],
  },
  {
    id: "zed",
    name: "Zed Editor",
    category: "editor",
    file: "~/.config/zed/settings.json",
    version: "v0.165",
    tone: "sapphire",
    summary: {
      zh: "按系统深浅自动切换 Mocha / Latte，内置 JetBrains Mono 连字配置。",
      en: "Auto-switches Mocha and Latte with system appearance and JetBrains Mono ligatures.",
    },
    snippet: (accent) => [
      { tokens: [{ text: "{", tone: "plain" }] },
      {
        tokens: [
          { text: '  "theme"', tone: "sapphire" },
          { text: ": { ", tone: "muted" },
          { text: '"dark"', tone: "lavender" },
          { text: ": ", tone: "muted" },
          { text: '"Catppuccin Mocha"', tone: "green" },
          { text: " },", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: '  "buffer_font_size"', tone: "sapphire" },
          { text: ": ", tone: "muted" },
          { text: "14", tone: "peach" },
          { text: `, // accent: ${accent}`, tone: "muted" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
];

export default function CatppuccinPastelWorkspace({ locale = "zh" }: { locale?: CtpLocale }) {
  const isZh = locale === "zh";

  const [accent, setAccent] = React.useState<CtpAccentId>("mauve");
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<PortCategory>("all");
  const [queuedIds, setQueuedIds] = React.useState<string[]>(["nvim", "ghostty", "starship"]);
  const [focusedId, setFocusedId] = React.useState<string>("nvim");
  const [synced, setSynced] = React.useState(false);

  const visiblePorts = DOTFILE_PORTS.filter((port) => {
    if (category === "queued" && !queuedIds.includes(port.id)) return false;
    if (category !== "all" && category !== "queued" && port.category !== category) return false;
    const q = query.trim().toLowerCase();
    if (q) {
      const hay =
        `${port.name} ${port.file} ${port.category} ${port.summary.zh} ${port.summary.en}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  });

  const focusedPort =
    DOTFILE_PORTS.find((p) => p.id === focusedId) ?? visiblePorts[0] ?? DOTFILE_PORTS[0];

  const isFocusedQueued = queuedIds.includes(focusedPort.id);

  const toggleQueue = (id: string) => {
    setSynced(false);
    setQueuedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <div className={`ctp-root ${ctpAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1260px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Workbench Header */}
        <header className="mb-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <CtpBadge tone="accent">
                  <CtpIcon icon={FolderGit2} size="xs" />
                  <span>{isZh ? "暖彩配置工作台 · DOTFILES" : "DOTFILE PORT WORKBENCH"}</span>
                </CtpBadge>
                <CtpBadge tone="green">
                  <CtpIcon icon={GitBranch} size="xs" />
                  <span>
                    {isZh ? `待同步：${queuedIds.length} 项` : `QUEUED: ${queuedIds.length}`}
                  </span>
                </CtpBadge>
              </div>
              <h1 className="ctp-display mt-2 text-2xl font-bold text-[var(--ctp-ink)] sm:text-3xl">
                {isZh ? "编辑器与终端粉彩配置管理台" : "Cozy Dotfile & Theme Port Manager"}
              </h1>
            </div>
            <CtpAccentPicker value={accent} onChange={setAccent} locale={locale} />
          </div>

          {/* Search & Category Filter Row */}
          <div className="ctp-card grid grid-cols-1 gap-3 p-4 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-5">
              <CtpInput
                label={isZh ? "检索工具名、配置文件或特性" : "SEARCH PORTS OR DOTFILES"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh
                    ? "例如：Neovim / starship.toml / Diff..."
                    : "e.g. Neovim, starship.toml, diff..."
                }
              />
            </div>
            <div className="min-w-0 lg:col-span-7">
              <div className="ctp-mono mb-1.5 text-[10px] font-semibold tracking-[0.08em] uppercase text-[var(--ctp-ink-muted)]">
                {isZh ? "按环境分类筛选" : "FILTER BY TOOL CATEGORY"}
              </div>
              <CtpTabs
                value={category}
                onChange={setCategory}
                options={[
                  {
                    value: "all",
                    count: String(DOTFILE_PORTS.length),
                    label: isZh ? "全部" : "All",
                  },
                  { value: "editor", label: isZh ? "编辑器" : "Editor" },
                  { value: "terminal", label: isZh ? "终端" : "Terminal" },
                  { value: "shell", label: "Shell" },
                  {
                    value: "queued",
                    count: String(queuedIds.length),
                    label: isZh ? "已选同步" : "Queued",
                  },
                ]}
              />
            </div>
          </div>
        </header>

        {/* Main 12-Col Workbench: Left Ports (7) + Right Live Buffer Preview & Sync Queue (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-7">
            {visiblePorts.length === 0 ? (
              <div className="ctp-card p-8 text-center">
                <div
                  style={{
                    borderColor: "var(--ctp-accent)",
                    backgroundColor: "var(--ctp-accent-soft)",
                    color: "var(--ctp-accent-text)",
                  }}
                  className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border"
                >
                  <CtpIcon icon={Search} size="md" />
                </div>
                <h2 className="ctp-display text-lg font-bold text-[var(--ctp-ink)]">
                  {isZh ? "没有找到匹配的粉彩端口配置" : "No Matching Dotfile Ports"}
                </h2>
                <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[var(--ctp-ink-muted)]">
                  {isZh
                    ? "当前搜索词或分类下暂无匹配的配置模板。点击下方按钮清空条件，恢复全部 6 个暖彩端口。"
                    : "Your current search or category filter returned zero ports. Reset filters to restore all 6 pastel templates."}
                </p>
                <div className="mt-5 flex justify-center">
                  <CtpButton size="sm" variant="accent" onClick={resetFilters}>
                    <CtpIcon icon={RotateCcw} size="xs" />
                    <span>
                      {isZh ? "清空筛选并恢复全部端口" : "Reset Filters & Restore All Ports"}
                    </span>
                  </CtpButton>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {visiblePorts.map((port) => {
                  const queued = queuedIds.includes(port.id);
                  const active = focusedPort.id === port.id;
                  return (
                    <article
                      key={port.id}
                      style={{
                        borderColor: active ? "var(--ctp-accent)" : "var(--ctp-rule)",
                      }}
                      className="ctp-card ctp-transition flex min-w-0 flex-col p-4"
                    >
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <CtpBadge tone={port.tone}>
                          <CtpIcon
                            icon={
                              port.category === "editor"
                                ? Code2
                                : port.category === "terminal"
                                  ? Terminal
                                  : Layers
                            }
                            size="xs"
                          />
                          <span>{port.category.toUpperCase()}</span>
                        </CtpBadge>
                        <span className="ctp-mono text-[10px] text-[var(--ctp-ink-muted)]">
                          {port.version}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setFocusedId(port.id)}
                        className="cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
                      >
                        <h3 className="ctp-display text-base font-bold text-[var(--ctp-ink)] hover:text-[var(--ctp-accent-text)]">
                          {port.name}
                        </h3>
                        <div className="ctp-mono mt-0.5 truncate text-[11px] text-[var(--ctp-accent-text)]">
                          {port.file}
                        </div>
                      </button>

                      <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--ctp-ink-sub)]">
                        {isZh ? port.summary.zh : port.summary.en}
                      </p>

                      <div
                        style={{ borderColor: "var(--ctp-rule-faint)" }}
                        className="mt-3 flex items-center justify-between gap-2 border-t pt-3"
                      >
                        <button
                          type="button"
                          onClick={() => setFocusedId(port.id)}
                          className="ctp-mono cursor-pointer text-[11px] font-medium text-[var(--ctp-ink-muted)] hover:text-[var(--ctp-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
                        >
                          {isZh ? "检视配置 →" : "Inspect →"}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleQueue(port.id)}
                          style={{
                            color: queued ? "var(--ctp-green-text)" : "var(--ctp-accent-text)",
                          }}
                          className="ctp-mono inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
                        >
                          <CtpIcon icon={queued ? Check : Plus} size="xs" />
                          <span>
                            {queued
                              ? isZh
                                ? "已在同步单"
                                : "QUEUED"
                              : isZh
                                ? "加入同步"
                                : "QUEUE"}
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Pane: Live Dotfile Preview & Sync Queue (5 cols) */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <CtpCodeWindow
              filename={focusedPort.file}
              badge={`${focusedPort.name.toUpperCase()} · ${accent.toUpperCase()}`}
              lines={focusedPort.snippet(accent)}
              footer={
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="ctp-mono text-[10px] text-[var(--ctp-ink-muted)]">
                    {focusedPort.version} · MOCHA / LATTE
                  </span>
                  <CtpButton
                    size="sm"
                    variant={isFocusedQueued ? "surface" : "accent"}
                    onClick={() => toggleQueue(focusedPort.id)}
                  >
                    <CtpIcon icon={isFocusedQueued ? X : Plus} size="xs" />
                    <span>
                      {isFocusedQueued
                        ? isZh
                          ? "移出同步"
                          : "Remove"
                        : isZh
                          ? "加入同步"
                          : "Add to Sync"}
                    </span>
                  </CtpButton>
                </div>
              }
            />

            {/* Dotfile Sync Queue Card */}
            <div className="ctp-card p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="ctp-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--ctp-ink)]">
                  <CtpIcon icon={FileCode2} size="xs" className="text-[var(--ctp-accent-text)]" />
                  <span>{isZh ? "本地点文件写入队列" : "LOCAL DOTFILE SYNC QUEUE"}</span>
                </span>
                <span className="ctp-mono text-xs font-semibold text-[var(--ctp-accent-text)]">
                  {queuedIds.length} / {DOTFILE_PORTS.length}
                </span>
              </div>

              {queuedIds.length === 0 ? (
                <p className="py-3 text-xs text-[var(--ctp-ink-muted)]">
                  {isZh
                    ? "队列为空，请从左侧勾选至少一个编辑器或终端配置。"
                    : "Queue is empty. Select at least one editor or terminal port on the left."}
                </p>
              ) : (
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {queuedIds.map((qid) => {
                    const entry = DOTFILE_PORTS.find((p) => p.id === qid);
                    if (!entry) return null;
                    return (
                      <button
                        key={qid}
                        type="button"
                        onClick={() => setFocusedId(entry.id)}
                        style={{
                          borderColor: "var(--ctp-accent)",
                          backgroundColor: "var(--ctp-accent-soft)",
                          color: "var(--ctp-accent-text)",
                        }}
                        className="ctp-mono inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold"
                      >
                        <CtpIcon icon={Cpu} size="xs" />
                        <span>{entry.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <CtpButton
                variant={synced ? "green" : "accent"}
                size="sm"
                className="w-full"
                disabled={queuedIds.length === 0}
                onClick={() => setSynced(true)}
              >
                <CtpIcon icon={synced ? Check : Sparkles} size="xs" />
                <span>
                  {synced
                    ? isZh
                      ? `已将 ${queuedIds.length} 份 ${accent.toUpperCase()} 配置写入 ~/.config`
                      : `Synced ${queuedIds.length} ${accent.toUpperCase()} Configs to ~/.config`
                    : isZh
                      ? `一键应用 ${queuedIds.length} 项粉彩配置 (${accent.toUpperCase()})`
                      : `Apply ${queuedIds.length} Pastel Configs (${accent.toUpperCase()})`}
                </span>
              </CtpButton>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
