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
  Wand2,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CTP_ACCENTS_14,
  CTP_FLAVOURS,
  CtpAccentPicker,
  CtpBadge,
  CtpButton,
  CtpCodeWindow,
  CtpFlavourSwitcher,
  CtpIcon,
  CtpInput,
  CtpTabs,
  ctpAccentClass,
  useCtpFlavourState,
  type CtpAccentId,
  type CtpCodeLine,
  type CtpFlavourId,
  type CtpLocale,
} from "../primitives";

type PortCategory = "all" | "editor" | "terminal" | "shell" | "app" | "queued";

interface CatppuccinPort {
  id: string;
  repo: string;
  name: string;
  category: "editor" | "terminal" | "shell" | "app";
  file: string;
  version: string;
  whiskers: boolean;
  maintainer: string;
  openPrs: number;
  tone: "mauve" | "pink" | "blue" | "peach" | "sapphire" | "green" | "teal";
  summary: { zh: string; en: string };
  snippet: (
    flavour: CtpFlavourId,
    accent: CtpAccentId,
    baseHex: string,
    accentHex: string
  ) => CtpCodeLine[];
}

const CATPPUCCIN_PORTS: CatppuccinPort[] = [
  {
    id: "nvim",
    repo: "catppuccin/nvim",
    name: "Neovim",
    category: "editor",
    file: "lua/plugins/catppuccin.lua",
    version: "v1.10.0",
    whiskers: true,
    maintainer: "@nullchilly",
    openPrs: 4,
    tone: "mauve",
    summary: {
      zh: "原生支持 Treesitter、LSP 语义 Token、Telescope 与全 4 款风味自动切换。",
      en: "First-class Treesitter, LSP semantic tokens, Telescope borders, and all 4 flavours.",
    },
    snippet: (flavour, accent, baseHex, accentHex) => [
      { tokens: [{ text: `-- catppuccin/nvim · ${flavour} (${baseHex})`, tone: "muted" }] },
      { tokens: [{ text: "return {", tone: "mauve" }] },
      {
        tokens: [
          { text: "  flavour", tone: "lavender" },
          { text: " = ", tone: "muted" },
          { text: `"${flavour}"`, tone: "green" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  custom_highlights", tone: "pink" },
          { text: " = { CursorLineNr = { fg = ", tone: "plain" },
          { text: `"${accentHex}"`, tone: "accent" },
          { text: " } },", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  integrations", tone: "blue" },
          { text: " = { treesitter = ", tone: "plain" },
          { text: "true", tone: "peach" },
          { text: ", telescope = ", tone: "plain" },
          { text: "true", tone: "peach" },
          { text: ` }, -- ${accent}`, tone: "muted" },
        ],
      },
      { tokens: [{ text: "}", tone: "mauve" }] },
    ],
  },
  {
    id: "ghostty",
    repo: "catppuccin/ghostty",
    name: "Ghostty",
    category: "terminal",
    file: "~/.config/ghostty/config",
    version: "v1.4.2",
    whiskers: true,
    maintainer: "@ghost-brew",
    openPrs: 1,
    tone: "peach",
    summary: {
      zh: "Whiskers 生成的 16 色 ANSI 柔彩终端主题，附带光标与选区色彩映射。",
      en: "Whiskers-rendered 16-color ANSI pastel palette with soothing selection fill.",
    },
    snippet: (flavour, accent, baseHex, accentHex) => [
      { tokens: [{ text: `# catppuccin/ghostty · ${flavour}`, tone: "muted" }] },
      {
        tokens: [
          { text: "theme", tone: "blue" },
          { text: " = ", tone: "muted" },
          { text: `catppuccin-${flavour}`, tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "background", tone: "blue" },
          { text: " = ", tone: "muted" },
          { text: baseHex, tone: "peach" },
        ],
      },
      {
        tokens: [
          { text: "cursor-color", tone: "pink" },
          { text: " = ", tone: "muted" },
          { text: `${accentHex}  # ${accent}`, tone: "accent" },
        ],
      },
    ],
  },
  {
    id: "starship",
    repo: "catppuccin/starship",
    name: "Starship Prompt",
    category: "shell",
    file: "~/.config/starship.toml",
    version: "v1.21.0",
    whiskers: true,
    maintainer: "@star-pastel",
    openPrs: 2,
    tone: "pink",
    summary: {
      zh: "内置 4 风味调色表 `[palettes.catppuccin_*]` 与圆角胶囊命令提示符。",
      en: "Ships complete [palettes.catppuccin_*] tables and pastel pill prompt segments.",
    },
    snippet: (flavour, accent, baseHex, accentHex) => [
      {
        tokens: [
          { text: "palette", tone: "blue" },
          { text: " = ", tone: "muted" },
          { text: `"catppuccin_${flavour}"`, tone: "green" },
        ],
      },
      { tokens: [{ text: "[character]", tone: "mauve" }] },
      {
        tokens: [
          { text: "success_symbol", tone: "sapphire" },
          { text: " = ", tone: "muted" },
          { text: `"[❯](bold ${accent})"`, tone: "accent" },
        ],
      },
      {
        tokens: [{ text: `# base=${baseHex} accent=${accentHex}`, tone: "muted" }],
      },
    ],
  },
  {
    id: "tmux",
    repo: "catppuccin/tmux",
    name: "Tmux Status",
    category: "terminal",
    file: "~/.tmux.conf",
    version: "v2.1.3",
    whiskers: true,
    maintainer: "@tmux-cafe",
    openPrs: 5,
    tone: "sapphire",
    summary: {
      zh: "Mantle 槽底配圆角会话胶囊标签，清晰呈现目录、Git 分支与宿主机状态。",
      en: "Mantle statusline with rounded pastel window pills for sessions and git branches.",
    },
    snippet: (flavour, accent) => [
      {
        tokens: [
          { text: "set ", tone: "mauve" },
          { text: "-g @catppuccin_flavor ", tone: "blue" },
          { text: `'${flavour}'`, tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "set ", tone: "mauve" },
          { text: "-g @catppuccin_window_status_style ", tone: "blue" },
          { text: "'rounded'", tone: "peach" },
        ],
      },
      {
        tokens: [
          { text: "set ", tone: "mauve" },
          { text: "-g @catppuccin_accent ", tone: "pink" },
          { text: `'${accent}'`, tone: "accent" },
        ],
      },
    ],
  },
  {
    id: "zed",
    repo: "catppuccin/zed",
    name: "Zed Editor",
    category: "editor",
    file: "~/.config/zed/settings.json",
    version: "v0.165",
    whiskers: true,
    maintainer: "@zed-latte",
    openPrs: 3,
    tone: "blue",
    summary: {
      zh: "内置 Latte / Frappé / Macchiato / Mocha 四风味与无闪烁 GPU 语法渲染。",
      en: "Includes all 4 official flavours with crisp GPU-accelerated syntax highlighting.",
    },
    snippet: (flavour, accent) => [
      { tokens: [{ text: "{", tone: "plain" }] },
      {
        tokens: [
          { text: '  "theme"', tone: "blue" },
          { text: ": ", tone: "muted" },
          { text: `"Catppuccin ${flavour[0].toUpperCase()}${flavour.slice(1)}"`, tone: "green" },
          { text: ",", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: '  "accent"', tone: "pink" },
          { text: ": ", tone: "muted" },
          { text: `"${accent}"`, tone: "accent" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
  {
    id: "obsidian",
    repo: "catppuccin/obsidian",
    name: "Obsidian Notes",
    category: "app",
    file: ".obsidian/themes/Catppuccin/theme.css",
    version: "v1.7.4",
    whiskers: true,
    maintainer: "@anp-studio",
    openPrs: 2,
    tone: "teal",
    summary: {
      zh: "为双链笔记、Callout 块与白板卡片注入 14 色粉彩标签与柔和标题阶梯。",
      en: "Brings 14 pastel heading accents, cozy callout blocks, and canvas cards to notes.",
    },
    snippet: (flavour, accent, baseHex, accentHex) => [
      { tokens: [{ text: `/* catppuccin/obsidian · ${flavour} */`, tone: "muted" }] },
      {
        tokens: [
          { text: ".theme-catppuccin", tone: "mauve" },
          { text: " { --background-primary: ", tone: "plain" },
          { text: baseHex, tone: "green" },
          { text: "; }", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  --interactive-accent", tone: "pink" },
          { text: ": ", tone: "muted" },
          { text: `${accentHex}; /* ${accent} */`, tone: "accent" },
        ],
      },
    ],
  },
  {
    id: "delta",
    repo: "catppuccin/delta",
    name: "Git Delta",
    category: "shell",
    file: "~/.gitconfig",
    version: "v0.18.2",
    whiskers: true,
    maintainer: "@diff-brew",
    openPrs: 0,
    tone: "green",
    summary: {
      zh: "薄荷绿增行与莓果红删行双栏代码差异视图，长 PR 评审不刺眼。",
      en: "Mint green additions and berry red removals for glare-free side-by-side diffs.",
    },
    snippet: (flavour, accent) => [
      { tokens: [{ text: "[delta]", tone: "mauve" }] },
      {
        tokens: [
          { text: "  features", tone: "blue" },
          { text: " = ", tone: "muted" },
          { text: `catppuccin-${flavour}`, tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "  hunk-header-style", tone: "pink" },
          { text: " = ", tone: "muted" },
          { text: `"${accent} bold"`, tone: "accent" },
        ],
      },
    ],
  },
  {
    id: "btop",
    repo: "catppuccin/btop",
    name: "Btop Monitor",
    category: "app",
    file: "~/.config/btop/themes/catppuccin.theme",
    version: "v1.3.0",
    whiskers: false,
    maintainer: "@tui-cup",
    openPrs: 1,
    tone: "peach",
    summary: {
      zh: "以薄荷绿 → 蓝宝石 → 樱花粉渐变曲线绘制实时 CPU、内存与磁盘吞吐。",
      en: "Smooth green-to-sapphire-to-pink telemetry gradients for CPU, RAM, and network graphs.",
    },
    snippet: (flavour, accent, baseHex, accentHex) => [
      { tokens: [{ text: `# catppuccin/btop · ${flavour}`, tone: "muted" }] },
      {
        tokens: [
          { text: "theme[main_bg]", tone: "blue" },
          { text: "=", tone: "muted" },
          { text: `"${baseHex}"`, tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "theme[hi_fg]", tone: "pink" },
          { text: "=", tone: "muted" },
          { text: `"${accentHex}"  # ${accent}`, tone: "accent" },
        ],
      },
    ],
  },
];

export default function CatppuccinPastelWorkspace({ locale = "zh" }: { locale?: CtpLocale }) {
  const isZh = locale === "zh";
  const { rootRef, flavour, flavourClass, setFlavour } = useCtpFlavourState();
  const [accent, setAccent] = React.useState<CtpAccentId>("mauve");
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<PortCategory>("all");
  const [queuedIds, setQueuedIds] = React.useState<string[]>(["nvim", "ghostty", "starship"]);
  const [focusedId, setFocusedId] = React.useState<string>("nvim");
  const [built, setBuilt] = React.useState(false);

  const activeFlavourSpec = CTP_FLAVOURS.find((f) => f.id === flavour) ?? CTP_FLAVOURS[3];
  const activeAccentSpec = CTP_ACCENTS_14.find((a) => a.id === accent) ?? CTP_ACCENTS_14[3];
  const activeAccentHex = activeAccentSpec.hexByFlavour[flavour];

  const visiblePorts = CATPPUCCIN_PORTS.filter((port) => {
    if (category === "queued" && !queuedIds.includes(port.id)) return false;
    if (category !== "all" && category !== "queued" && port.category !== category) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const hay =
      `${port.name} ${port.repo} ${port.file} ${port.maintainer} ${port.summary.zh} ${port.summary.en}`.toLowerCase();
    return hay.includes(q);
  });

  const focusedPort =
    CATPPUCCIN_PORTS.find((p) => p.id === focusedId) ?? visiblePorts[0] ?? CATPPUCCIN_PORTS[0];
  const isFocusedQueued = queuedIds.includes(focusedPort.id);

  const toggleQueue = (id: string) => {
    setBuilt(false);
    setQueuedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      ref={rootRef}
      className={`ctp-root ${flavourClass} ${ctpAccentClass(accent)} min-h-full w-full overflow-x-hidden`}
    >
      <div className="mx-auto max-w-[1260px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        {/* Maintainer Board Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <CtpBadge tone="accent">
                  <CtpIcon icon={FolderGit2} size="xs" />
                  <span>{isZh ? "CATPPUCCIN 端口维护看板" : "PORT MAINTENANCE BOARD"}</span>
                </CtpBadge>
                <CtpBadge tone="green">
                  <CtpIcon icon={Wand2} size="xs" />
                  <span>7/8 WHISKERS v2.5</span>
                </CtpBadge>
                <CtpBadge tone="pink">
                  <CtpIcon icon={GitBranch} size="xs" />
                  <span>
                    {isZh ? `已选构建：${queuedIds.length} 项` : `BUNDLE: ${queuedIds.length}`}
                  </span>
                </CtpBadge>
              </div>
              <h1 className="ctp-display mt-2 text-2xl font-bold text-[var(--ctp-ink)] sm:text-3xl">
                {isZh
                  ? "官方端口维护与 Whiskers 构建队列"
                  : "Port Maintainer Board & Whiskers Queue"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <CtpFlavourSwitcher value={flavour} onChange={setFlavour} locale={locale} />
              <CtpAccentPicker value={accent} onChange={setAccent} locale={locale} />
            </div>
          </div>

          {/* Search & Category Filter Card */}
          <div className="ctp-card grid grid-cols-1 gap-3 p-4 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-5">
              <CtpInput
                label={
                  isZh ? "检索端口仓库、维护者或配置文件" : "SEARCH PORTS, REPOS OR MAINTAINERS"
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh
                    ? "例如：nvim / obsidian / @nullchilly..."
                    : "e.g. nvim, obsidian, @nullchilly..."
                }
              />
            </div>
            <div className="min-w-0 lg:col-span-7">
              <div className="ctp-mono mb-1.5 text-[10px] font-semibold tracking-[0.08em] uppercase text-[var(--ctp-ink-muted)]">
                {isZh ? "按端口类别筛选" : "FILTER BY PORT CATEGORY"}
              </div>
              <CtpTabs
                value={category}
                onChange={setCategory}
                options={[
                  {
                    value: "all",
                    count: String(CATPPUCCIN_PORTS.length),
                    label: isZh ? "全部" : "All",
                  },
                  { value: "editor", label: isZh ? "编辑器" : "Editors" },
                  { value: "terminal", label: isZh ? "终端" : "Terminals" },
                  { value: "shell", label: "Shell" },
                  { value: "app", label: isZh ? "应用" : "Apps" },
                  {
                    value: "queued",
                    count: String(queuedIds.length),
                    label: isZh ? "构建单" : "Bundle",
                  },
                ]}
              />
            </div>
          </div>
        </header>

        {/* Main 12-Col Board: Port Cards (7) + Whiskers Render Preview & Queue (5) */}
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
                  {isZh ? "未找到匹配的 Catppuccin 端口" : "No Matching Catppuccin Ports"}
                </h2>
                <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[var(--ctp-ink-muted)]">
                  {isZh
                    ? "清空搜索条件即可恢复全部 8 个精选维护端口。"
                    : "Reset your search or category tab to restore all 8 curated ports."}
                </p>
                <div className="mt-5 flex justify-center">
                  <CtpButton
                    size="sm"
                    variant="accent"
                    onClick={() => {
                      setQuery("");
                      setCategory("all");
                    }}
                  >
                    <CtpIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置全部筛选" : "Reset All Filters"}</span>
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
                          <span>{port.version}</span>
                        </CtpBadge>
                        {/* 4-Flavour Coverage Dots */}
                        <div
                          className="flex items-center gap-1"
                          title="Latte · Frappé · Macchiato · Mocha"
                        >
                          {CTP_FLAVOURS.map((fl) => (
                            <span
                              key={fl.id}
                              style={{
                                backgroundColor: `var(${fl.baseVar})`,
                                borderColor: "var(--ctp-rule-strong)",
                              }}
                              className="h-2.5 w-2.5 rounded-full border"
                            />
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setFocusedId(port.id)}
                        className="cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
                      >
                        <h3 className="ctp-display text-base font-bold text-[var(--ctp-ink)] hover:text-[var(--ctp-accent-text)]">
                          {port.name}
                        </h3>
                        <div className="ctp-mono mt-0.5 truncate text-[11px] text-[var(--ctp-blue-text)]">
                          {port.repo} · {port.maintainer}
                        </div>
                      </button>

                      <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--ctp-ink-sub)]">
                        {isZh ? port.summary.zh : port.summary.en}
                      </p>

                      <div
                        style={{ borderColor: "var(--ctp-rule-faint)" }}
                        className="mt-3 flex items-center justify-between gap-2 border-t pt-3"
                      >
                        <span className="ctp-mono text-[10px] text-[var(--ctp-ink-muted)]">
                          {port.whiskers ? "Whiskers ✓" : "Legacy"} · {port.openPrs} PRs
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleQueue(port.id)}
                          style={{
                            color: queued ? "var(--ctp-green-text)" : "var(--ctp-accent-text)",
                          }}
                          className="ctp-mono inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold hover:underline"
                        >
                          <CtpIcon icon={queued ? Check : Plus} size="xs" />
                          <span>
                            {queued
                              ? isZh
                                ? "已入构建单"
                                : "IN BUNDLE"
                              : isZh
                                ? "加入构建"
                                : "ADD"}
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Pane: Whiskers Render Inspector & Build Bundle */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <CtpCodeWindow
              filename={focusedPort.file}
              badge={`${activeFlavourSpec.name.toUpperCase()} · ${accent.toUpperCase()}`}
              lines={focusedPort.snippet(flavour, accent, activeFlavourSpec.base, activeAccentHex)}
              footer={
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="ctp-mono text-[10px] text-[var(--ctp-ink-muted)]">
                    {focusedPort.repo} · {focusedPort.version}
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
                          ? "移出构建单"
                          : "Remove"
                        : isZh
                          ? "加入构建单"
                          : "Add Port"}
                    </span>
                  </CtpButton>
                </div>
              }
            />

            <div className="ctp-card p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="ctp-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--ctp-ink)]">
                  <CtpIcon icon={FileCode2} size="xs" className="text-[var(--ctp-accent-text)]" />
                  <span>{isZh ? "Whiskers 批量渲染队列" : "WHISKERS BUILD QUEUE"}</span>
                </span>
                <span className="ctp-mono text-xs font-semibold text-[var(--ctp-accent-text)]">
                  {queuedIds.length} / {CATPPUCCIN_PORTS.length}
                </span>
              </div>

              {queuedIds.length === 0 ? (
                <p className="py-3 text-xs text-[var(--ctp-ink-muted)]">
                  {isZh
                    ? "构建队列为空，请从左侧勾选至少一个端口。"
                    : "Queue is empty. Select at least one port on the left."}
                </p>
              ) : (
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {queuedIds.map((qid) => {
                    const entry = CATPPUCCIN_PORTS.find((p) => p.id === qid);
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
                variant={built ? "green" : "accent"}
                size="sm"
                className="w-full"
                disabled={queuedIds.length === 0}
                onClick={() => setBuilt(true)}
              >
                <CtpIcon icon={built ? Check : Sparkles} size="xs" />
                <span>
                  {built
                    ? isZh
                      ? `已为 ${activeFlavourSpec.name} 生成 ${queuedIds.length} 份 ${accent} 配置`
                      : `Built ${queuedIds.length} ${activeFlavourSpec.name} (${accent}) Configs`
                    : isZh
                      ? `生成 ${queuedIds.length} 项 ${activeFlavourSpec.name} 端口配置`
                      : `Build ${queuedIds.length} ${activeFlavourSpec.name} Port Configs`}
                </span>
              </CtpButton>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
