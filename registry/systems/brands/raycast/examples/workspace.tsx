import {
  AppWindow,
  Calculator,
  Check,
  Clipboard,
  Code2,
  Copy,
  CornerDownLeft,
  Cpu,
  Download,
  ExternalLink,
  Folder,
  GitPullRequest,
  LayoutGrid,
  Palette,
  Pin,
  Search,
  Settings,
  Sparkles,
  Star,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  RaycastAppIcon,
  RaycastButton,
  RaycastIcon,
  RaycastKbd,
  RaycastPrismMark,
  RaycastSegmentedControl,
  RaycastShortcut,
  RaycastTag,
  type RaycastLocale,
  type RaycastTone,
} from "../primitives";

type CommandCategory = "all" | "commands" | "extensions" | "clipboard" | "scripts";

interface LauncherCommand {
  id: string;
  category: Exclude<CommandCategory, "all">;
  titleZh: string;
  titleEn: string;
  subZh: string;
  subEn: string;
  alias: string;
  hotkey: string[];
  typeZh: string;
  typeEn: string;
  detailZh: string;
  detailEn: string;
  latency: string;
  tone: RaycastTone;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

const COMMANDS: LauncherCommand[] = [
  {
    id: "cmd-pr",
    category: "extensions",
    titleZh: "查看待审核 Pull Requests",
    titleEn: "Search Open Pull Requests",
    subZh: "GitHub · 3 个待处理变更",
    subEn: "GitHub · 3 awaiting review",
    alias: "!pr",
    hotkey: ["⇧", "⌘", "P"],
    typeZh: "扩展",
    typeEn: "Extension",
    detailZh: "拉取当前组织下分配给你的活跃 PR，支持直接批准、复制分支名或在浏览器打开。",
    detailEn:
      "Fetch active pull requests assigned to you, approve inline, copy branch, or open in browser.",
    latency: "14ms",
    tone: "green",
    icon: GitPullRequest,
  },
  {
    id: "cmd-clip",
    category: "clipboard",
    titleZh: "剪贴板历史 · 最近复制 48 条",
    titleEn: "Clipboard History · 48 Items",
    subZh: "最近：git rebase -i origin/main",
    subEn: "Latest: git rebase -i origin/main",
    alias: "!clip",
    hotkey: ["⌥", "V"],
    typeZh: "剪贴板",
    typeEn: "Clipboard",
    detailZh: "支持模糊搜索文本、代码片段、颜色值与截图，按 ↵ 立即粘贴到前一个聚焦应用。",
    detailEn:
      "Fuzzy-search text, code blocks, hex swatches, and images; press ↵ to paste into active app.",
    latency: "4ms",
    tone: "blue",
    icon: Clipboard,
  },
  {
    id: "cmd-win",
    category: "commands",
    titleZh: "窗口对齐 · 左右二分屏",
    titleEn: "Window Management · Almost Maximize",
    subZh: "自动留出 12px 桌面边距",
    subEn: "Native 12px inset margin snap",
    alias: "!win",
    hotkey: ["⌃", "⌥", "M"],
    typeZh: "核心指令",
    typeEn: "Command",
    detailZh: "调用 macOS Accessibility API 零动画卡顿调整当前窗口，兼容外接超宽屏。",
    detailEn:
      "Resizes the active window via native macOS Accessibility APIs with zero frame stutter.",
    latency: "6ms",
    tone: "purple",
    icon: AppWindow,
  },
  {
    id: "cmd-kill",
    category: "scripts",
    titleZh: "释放端口 · Kill Port 3000 / 5173",
    titleEn: "Kill Local Dev Port (3000 / 5173)",
    subZh: "Shell Script · 检测占用进程",
    subEn: "Shell Script · Inspect listening PIDs",
    alias: "!kill",
    hotkey: ["⌘", "⇧", "X"],
    typeZh: "脚本",
    typeEn: "Script",
    detailZh: "扫描本地监听端口并一键发送 SIGTERM，省去手动 lsof -i 与 kill -9。",
    detailEn:
      "Lists active local listeners and sends SIGTERM in one keystroke instead of manual lsof/kill.",
    latency: "19ms",
    tone: "crimson",
    icon: Terminal,
  },
  {
    id: "cmd-color",
    category: "commands",
    titleZh: "系统取色器 · 屏幕吸管",
    titleEn: "Color Picker · Screen Loupe",
    subZh: "上次取样：Sunset Coral · Display P3",
    subEn: "Last pick: Sunset Coral · Display P3",
    alias: "!pick",
    hotkey: ["⇧", "⌘", "C"],
    typeZh: "核心指令",
    typeEn: "Command",
    detailZh: "全局屏幕放大镜取色并自动归档至色板历史，支持 Hex、RGB 与 Display P3 格式复制。",
    detailEn:
      "Global pixel loupe picker with automatic swatch history in Hex, RGB, and Display P3 formats.",
    latency: "8ms",
    tone: "crimson",
    icon: Palette,
  },
  {
    id: "cmd-calc",
    category: "commands",
    titleZh: "单位与汇率换算 · 128 USD to CNY",
    titleEn: "Instant Converter · 128 USD to EUR",
    subZh: "自动识别时区、像素与货币表达式",
    subEn: "Parses timezones, CSS units & currencies",
    alias: "=",
    hotkey: ["↵"],
    typeZh: "计算器",
    typeEn: "Calculator",
    detailZh: "直接在启动器搜索框键入表达式即刻返回可复制结果，无需打开独立计算器。",
    detailEn:
      "Type natural math or unit expressions directly in the search bar and copy results instantly.",
    latency: "2ms",
    tone: "amber",
    icon: Calculator,
  },
  {
    id: "cmd-ai",
    category: "extensions",
    titleZh: "Quick-Ask AI · 解释选中代码",
    titleEn: "Quick-Ask AI · Explain Selected Code",
    subZh: "上下文感知 · 零窗口切换",
    subEn: "Selection-aware · Zero tab switching",
    alias: "!ai",
    hotkey: ["⌘", "J"],
    typeZh: "AI 扩展",
    typeEn: "AI",
    detailZh: "直接读取当前编辑器选区并在浮层内流式回答，支持 ⇧⌘C 一键复制修复补丁。",
    detailEn:
      "Reads your active editor selection and streams an inline fix with one-key ⇧⌘C patch copy.",
    latency: "120ms",
    tone: "purple",
    icon: Sparkles,
  },
];

interface StoreExtension {
  id: string;
  nameZh: string;
  nameEn: string;
  author: string;
  descZh: string;
  descEn: string;
  installs: string;
  category: "dev" | "design" | "ops";
  tone: RaycastTone;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  defaultInstalled?: boolean;
}

const STORE_EXTENSIONS: StoreExtension[] = [
  {
    id: "ext-git",
    nameZh: "Git 仓库速查",
    nameEn: "Git Repo Navigator",
    author: "@kestrel-dev",
    descZh: "模糊切换本地分支、查看 CI 流水线并快速创建 PR。",
    descEn: "Fuzzy-jump across local repos, inspect CI runs, and open PRs in seconds.",
    installs: "148.2k",
    category: "dev",
    tone: "green",
    icon: GitPullRequest,
    defaultInstalled: true,
  },
  {
    id: "ext-docker",
    nameZh: "容器控制面板",
    nameEn: "Container Control",
    author: "@opsfoundry",
    descZh: "直接启停 Docker 容器、流式查看日志并清理悬空镜像。",
    descEn: "Start, stop, tail logs, and prune local Docker containers from one key.",
    installs: "92.4k",
    category: "ops",
    tone: "blue",
    icon: Cpu,
  },
  {
    id: "ext-tokens",
    nameZh: "屏幕取色与色板库",
    nameEn: "Color Loupe & Swatches",
    author: "@studio-lin",
    descZh: "全局屏幕吸管取色、管理收藏色板并一键转换 Display P3 与 OKLCH。",
    descEn:
      "Sample any pixel on screen, organize swatch collections, and copy Display P3 or OKLCH.",
    installs: "76.9k",
    category: "design",
    tone: "crimson",
    icon: Palette,
    defaultInstalled: true,
  },
  {
    id: "ext-snippets",
    nameZh: "动态代码片段引擎",
    nameEn: "Smart Snippet Vault",
    author: "@keyforge",
    descZh: "支持光标占位符、剪贴板插值与 Markdown 团队共享库。",
    descEn: "Cursor placeholders, clipboard interpolation, and team-synced Markdown templates.",
    installs: "114.6k",
    category: "dev",
    tone: "purple",
    icon: Code2,
  },
  {
    id: "ext-files",
    nameZh: "本地文件极速索引",
    nameEn: "Instant File Radar",
    author: "@core-mac",
    descZh: "毫秒检索代码库与设计稿，支持空格预览与路径复制。",
    descEn: "Millisecond Spotlight-free search across projects with Quick Look and path copy.",
    installs: "203.1k",
    category: "ops",
    tone: "amber",
    icon: Folder,
    defaultInstalled: true,
  },
  {
    id: "ext-mcp",
    nameZh: "MCP 工具桥接器",
    nameEn: "Local MCP Bridge",
    author: "@raybar-labs",
    descZh: "将本机 CLI、数据库与文档接口直接映射为可检索命令。",
    descEn: "Expose local CLIs, databases, and docs directly as searchable launcher actions.",
    installs: "64.8k",
    category: "dev",
    tone: "crimson",
    icon: Zap,
  },
];

export default function RaycastWorkspace({ locale = "zh" }: { locale?: RaycastLocale }) {
  const isZh = locale === "zh";

  const [mode, setMode] = React.useState<"launcher" | "store">("launcher");
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<CommandCategory>("all");
  const [selectedId, setSelectedId] = React.useState(COMMANDS[0].id);
  const [pinnedIds, setPinnedIds] = React.useState<string[]>(["cmd-pr"]);
  const [actionsOpen, setActionsOpen] = React.useState(false);
  const [actionQuery, setActionQuery] = React.useState("");
  const [statusLog, setStatusLog] = React.useState<string | null>(null);

  // Store state
  const [storeQuery, setStoreQuery] = React.useState("");
  const [storeCat, setStoreCat] = React.useState<"all" | "dev" | "design" | "ops">("all");
  const [installedIds, setInstalledIds] = React.useState<string[]>(
    STORE_EXTENSIONS.filter((e) => e.defaultInstalled).map((e) => e.id)
  );

  const filteredCommands = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = COMMANDS.filter((c) => {
      if (category !== "all" && c.category !== category) return false;
      if (!q) return true;
      const hay =
        `${c.titleZh} ${c.titleEn} ${c.subZh} ${c.subEn} ${c.alias} ${c.typeZh} ${c.typeEn}`.toLowerCase();
      return hay.includes(q);
    });
    return [...list].sort((a, b) => {
      const aPin = pinnedIds.includes(a.id) ? 0 : 1;
      const bPin = pinnedIds.includes(b.id) ? 0 : 1;
      return aPin - bPin;
    });
  }, [query, category, pinnedIds]);

  const activeCmd =
    filteredCommands.find((c) => c.id === selectedId) ?? filteredCommands[0] ?? COMMANDS[0];

  const isPinned = pinnedIds.includes(activeCmd.id);

  const popoverActions = React.useMemo(() => {
    const raw = [
      {
        id: "open",
        icon: CornerDownLeft,
        label: isZh ? "运行此命令" : "Open Command",
        keys: ["↵"],
        run: () => {
          setStatusLog(
            isZh
              ? `已运行「${activeCmd.titleZh}」(${activeCmd.latency})`
              : `Executed "${activeCmd.titleEn}" (${activeCmd.latency})`
          );
          setActionsOpen(false);
        },
      },
      {
        id: "pin",
        icon: Pin,
        label: isPinned
          ? isZh
            ? "取消置顶"
            : "Unpin Command"
          : isZh
            ? "置顶到顶部"
            : "Pin to Top",
        keys: ["⇧", "⌘", "P"],
        run: () => {
          setPinnedIds((prev) =>
            prev.includes(activeCmd.id)
              ? prev.filter((id) => id !== activeCmd.id)
              : [...prev, activeCmd.id]
          );
          setStatusLog(
            isPinned
              ? isZh
                ? "已取消置顶"
                : "Removed pin"
              : isZh
                ? "已置顶到命令首行"
                : "Pinned command to top"
          );
          setActionsOpen(false);
        },
      },
      {
        id: "deeplink",
        icon: Copy,
        label: isZh ? "复制命令别名与链接" : "Copy Deeplink & Alias",
        keys: ["⇧", "⌘", "C"],
        run: () => {
          setStatusLog(
            isZh
              ? `已复制 raybar://run/${activeCmd.id} (${activeCmd.alias})`
              : `Copied raybar://run/${activeCmd.id} (${activeCmd.alias})`
          );
          setActionsOpen(false);
        },
      },
      {
        id: "hotkey",
        icon: Settings,
        label: isZh ? "配置专属热键" : "Configure Hotkey",
        keys: ["⌘", ","],
        run: () => {
          setStatusLog(
            isZh
              ? `已打开「${activeCmd.alias}」快捷键配置`
              : `Opened hotkey binding for "${activeCmd.alias}"`
          );
          setActionsOpen(false);
        },
      },
      {
        id: "docs",
        icon: ExternalLink,
        label: isZh ? "在扩展商店中查看" : "Reveal in Extension Store",
        keys: ["⌘", "O"],
        run: () => {
          setActionsOpen(false);
          setMode("store");
        },
      },
    ];
    const q = actionQuery.trim().toLowerCase();
    if (!q) return raw;
    return raw.filter((a) => a.label.toLowerCase().includes(q));
  }, [activeCmd, actionQuery, isPinned, isZh]);

  const filteredStore = React.useMemo(() => {
    const q = storeQuery.trim().toLowerCase();
    return STORE_EXTENSIONS.filter((ext) => {
      if (storeCat !== "all" && ext.category !== storeCat) return false;
      if (!q) return true;
      const hay =
        `${ext.nameZh} ${ext.nameEn} ${ext.descZh} ${ext.descEn} ${ext.author}`.toLowerCase();
      return hay.includes(q);
    });
  }, [storeQuery, storeCat]);

  const toggleInstall = (id: string) => {
    setInstalledIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ray-bg)",
        color: "var(--ray-ink)",
      }}
      className="ray-root-type ray-ambient-hero min-h-full overflow-x-clip p-4 sm:p-8"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Top Workspace Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5">
            <RaycastPrismMark className="h-5 w-5" />
            <div>
              <h1 className="text-base font-semibold tracking-tight sm:text-lg">
                {mode === "launcher"
                  ? isZh
                    ? "命令启动器 · ⌘ Space"
                    : "Command Launcher · ⌘ Space"
                  : isZh
                    ? "扩展商店 · Extension Store"
                    : "Extension Store"}
              </h1>
              <p className="text-xs text-[var(--ray-ink-muted)]">
                {mode === "launcher"
                  ? isZh
                    ? "支持实时模糊过滤、置顶与右下角 ⌘K 操作面板"
                    : "Live fuzzy filtering, pinning, and interactive ⌘K Action Panel"
                  : isZh
                    ? "一键安装 TypeScript 原生扩展并同步至启动器"
                    : "Install verified native extensions directly into your launcher"}
              </p>
            </div>
          </div>

          <RaycastSegmentedControl
            value={mode}
            onChange={(v) => {
              setMode(v);
              setActionsOpen(false);
            }}
            options={[
              { value: "launcher", label: isZh ? "启动器 ⌘Space" : "Launcher" },
              {
                value: "store",
                label: isZh
                  ? `扩展商店 (${installedIds.length})`
                  : `Store (${installedIds.length})`,
              },
            ]}
          />
        </div>

        {mode === "launcher" ? (
          /* ================================================================
           * Interactive Frosted macOS Launcher + ⌘K Action Panel Popover
           * ================================================================ */
          <div className="ray-launcher-shell ray-launcher-enter relative overflow-hidden rounded-[14px]">
            {/* Search Input Header */}
            <div
              style={{ borderColor: "var(--ray-border-subtle)" }}
              className="flex flex-wrap items-center gap-2.5 border-b px-4 py-3.5"
            >
              <RaycastIcon icon={Search} size="md" className="text-[var(--ray-crimson)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh
                    ? "搜索命令、别名（如 !pr / !clip / !kill）…"
                    : "Search commands or aliases (!pr, !clip, !kill)..."
                }
                aria-label={isZh ? "模糊搜索命令" : "Fuzzy filter commands"}
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--ray-ink)] placeholder:text-[var(--ray-ink-subtle)] focus:outline-none sm:text-[15px]"
              />

              <div className="flex flex-wrap items-center gap-1">
                {(
                  [
                    { id: "all", zh: "全部", en: "All" },
                    { id: "commands", zh: "核心", en: "Core" },
                    { id: "extensions", zh: "扩展", en: "Extensions" },
                    { id: "clipboard", zh: "剪贴板", en: "Clipboard" },
                    { id: "scripts", zh: "脚本", en: "Scripts" },
                  ] as const
                ).map((tab) => {
                  const active = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCategory(tab.id)}
                      style={{
                        backgroundColor: active ? "var(--ray-bg-selected)" : "transparent",
                        borderColor: active ? "var(--ray-border)" : "transparent",
                        color: active ? "var(--ray-ink)" : "var(--ray-ink-muted)",
                      }}
                      className="ray-micro rounded-[6px] border px-2 py-1 text-[11.5px] font-medium"
                    >
                      {isZh ? tab.zh : tab.en}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Split Command List + Inspector Detail */}
            <div className="grid lg:grid-cols-[1.25fr_0.75fr]">
              {/* Left: Command List */}
              <div
                style={{ borderColor: "var(--ray-border-subtle)" }}
                className="min-w-0 space-y-1 p-2.5 lg:border-r"
              >
                <div className="flex items-center justify-between px-2.5 py-1 text-[11px] font-medium text-[var(--ray-ink-muted)]">
                  <span>
                    {isZh
                      ? `匹配命令 (${filteredCommands.length})`
                      : `Suggestions (${filteredCommands.length})`}
                  </span>
                  <span style={{ fontFamily: "var(--ray-font-mono)" }}>
                    {isZh ? "模糊排序" : "Fuzzy Rank"}
                  </span>
                </div>

                {filteredCommands.length === 0 ? (
                  <div className="rounded-[9px] px-3 py-8 text-center text-xs text-[var(--ray-ink-muted)]">
                    {isZh
                      ? "没有匹配的本地指令，试试清空关键词或切换分类。"
                      : "No local commands match. Clear your query or switch categories."}
                  </div>
                ) : (
                  filteredCommands.map((cmd) => {
                    const selected = cmd.id === activeCmd.id;
                    const pinned = pinnedIds.includes(cmd.id);
                    return (
                      <button
                        key={cmd.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(cmd.id);
                          setStatusLog(
                            isZh
                              ? `已选中「${cmd.titleZh}」— 按 ↵ 运行或 ⌘K 打开操作`
                              : `Selected "${cmd.titleEn}" — press ↵ to run or ⌘K for actions`
                          );
                        }}
                        style={{
                          backgroundColor: selected ? "var(--ray-bg-selected)" : "transparent",
                        }}
                        className="ray-row flex w-full min-w-0 items-center justify-between gap-2.5 rounded-[9px] px-2.5 py-2 text-left"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <RaycastAppIcon icon={cmd.icon} tone={cmd.tone} size="sm" />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="truncate text-[13px] font-medium text-[var(--ray-ink)]">
                                {isZh ? cmd.titleZh : cmd.titleEn}
                              </span>
                              {pinned ? (
                                <RaycastIcon
                                  icon={Pin}
                                  size="xs"
                                  className="text-[var(--ray-crimson)]"
                                />
                              ) : null}
                            </div>
                            <div className="truncate text-[11.5px] text-[var(--ray-ink-muted)]">
                              {isZh ? cmd.subZh : cmd.subEn}
                            </div>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span
                            style={{ fontFamily: "var(--ray-font-mono)" }}
                            className="hidden text-[11px] text-[var(--ray-ink-subtle)] sm:inline"
                          >
                            {cmd.alias}
                          </span>
                          <RaycastShortcut keys={cmd.hotkey} pressed={selected} />
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Right: Command Metadata Preview */}
              <div className="flex min-w-0 flex-col justify-between gap-4 p-4">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <RaycastAppIcon icon={activeCmd.icon} tone={activeCmd.tone} size="lg" />
                    <div className="min-w-0">
                      <RaycastTag tone={activeCmd.tone} dot={false}>
                        {isZh ? activeCmd.typeZh : activeCmd.typeEn}
                      </RaycastTag>
                      <h2 className="mt-1.5 text-sm font-semibold text-[var(--ray-ink)]">
                        {isZh ? activeCmd.titleZh : activeCmd.titleEn}
                      </h2>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-[var(--ray-ink-secondary)]">
                    {isZh ? activeCmd.detailZh : activeCmd.detailEn}
                  </p>

                  <div
                    style={{
                      backgroundColor: "var(--ray-bg-translucent)",
                      borderColor: "var(--ray-border-subtle)",
                    }}
                    className="space-y-2 rounded-[10px] border p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[var(--ray-ink-muted)]">
                        {isZh ? "快速别名" : "Command Alias"}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--ray-font-mono)",
                          color: "var(--ray-crimson-text)",
                        }}
                        className="font-medium"
                      >
                        {activeCmd.alias}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[var(--ray-ink-muted)]">
                        {isZh ? "快捷键绑定" : "Assigned Hotkey"}
                      </span>
                      <RaycastShortcut keys={activeCmd.hotkey} />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[var(--ray-ink-muted)]">
                        {isZh ? "平均响应耗时" : "Median Execution"}
                      </span>
                      <span
                        style={{ fontFamily: "var(--ray-font-mono)" }}
                        className="tabular-nums text-[var(--ray-green)]"
                      >
                        {activeCmd.latency}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <RaycastButton
                    variant="crimson"
                    size="sm"
                    className="flex-1"
                    onClick={() =>
                      setStatusLog(
                        isZh
                          ? `已执行「${activeCmd.titleZh}」(${activeCmd.latency})`
                          : `Executed "${activeCmd.titleEn}" (${activeCmd.latency})`
                      )
                    }
                  >
                    <RaycastIcon icon={CornerDownLeft} size="xs" />
                    <span>{isZh ? "立即运行" : "Run Now"}</span>
                  </RaycastButton>
                  <RaycastButton
                    variant="glass"
                    size="sm"
                    onClick={() => {
                      setActionsOpen((o) => !o);
                      setActionQuery("");
                    }}
                  >
                    <span>{isZh ? "操作" : "Actions"}</span>
                    <RaycastShortcut keys={["⌘", "K"]} />
                  </RaycastButton>
                </div>
              </div>
            </div>

            {/* Anchored ⌘K Action Panel Popover */}
            {actionsOpen ? (
              <div className="pointer-events-none absolute inset-x-3 bottom-12 z-20 flex justify-end">
                <div className="ray-popover ray-popover-enter pointer-events-auto w-full max-w-[300px] rounded-[12px] p-1.5 text-xs">
                  <div
                    style={{ borderColor: "var(--ray-border-subtle)" }}
                    className="flex items-center gap-2 border-b px-2.5 py-2"
                  >
                    <RaycastIcon icon={Search} size="xs" className="text-[var(--ray-ink-muted)]" />
                    <input
                      type="text"
                      value={actionQuery}
                      onChange={(e) => setActionQuery(e.target.value)}
                      placeholder={isZh ? "筛选操作指令…" : "Filter actions..."}
                      aria-label={isZh ? "筛选操作指令" : "Filter actions"}
                      className="min-w-0 flex-1 bg-transparent text-xs text-[var(--ray-ink)] placeholder:text-[var(--ray-ink-subtle)] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-0.5 pt-1">
                    {popoverActions.map((act, idx) => (
                      <button
                        key={act.id}
                        type="button"
                        onClick={act.run}
                        style={{
                          backgroundColor: idx === 0 ? "var(--ray-bg-selected)" : "transparent",
                          color: idx === 0 ? "var(--ray-ink)" : "var(--ray-ink-secondary)",
                        }}
                        className="ray-row flex w-full items-center justify-between gap-2 rounded-[7px] px-2.5 py-1.5 text-left"
                      >
                        <span className="inline-flex min-w-0 items-center gap-1.5">
                          <RaycastIcon icon={act.icon} size="xs" />
                          <span className="truncate">{act.label}</span>
                        </span>
                        <RaycastShortcut keys={act.keys} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {/* Launcher Footer Bar */}
            <div
              style={{
                backgroundColor: "var(--ray-bg-translucent)",
                borderColor: "var(--ray-border-subtle)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5 text-xs text-[var(--ray-ink-muted)]"
            >
              <div className="inline-flex min-w-0 items-center gap-2">
                <RaycastPrismMark className="h-4 w-4 shrink-0" />
                <span className="truncate">
                  {statusLog ??
                    (isZh
                      ? "按 ↵ 运行当前命令，点击右侧 ⌘K 呼出操作面板"
                      : "Press ↵ to run selected command, or toggle ⌘K Action Panel")}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setStatusLog(
                      isZh
                        ? `已运行「${activeCmd.titleZh}」(${activeCmd.latency})`
                        : `Executed "${activeCmd.titleEn}" (${activeCmd.latency})`
                    )
                  }
                  className="ray-micro inline-flex items-center gap-1.5 rounded-[6px] px-1.5 py-0.5 text-[var(--ray-ink)] hover:bg-[var(--ray-bg-hover)]"
                >
                  <span>{isZh ? "运行" : "Open"}</span>
                  <RaycastKbd>↵</RaycastKbd>
                </button>
                <button
                  type="button"
                  onClick={() => setActionsOpen((o) => !o)}
                  style={{
                    backgroundColor: actionsOpen ? "var(--ray-crimson-soft)" : "transparent",
                    color: actionsOpen ? "var(--ray-crimson-text)" : "var(--ray-ink)",
                  }}
                  className="ray-micro inline-flex items-center gap-1.5 rounded-[6px] px-1.5 py-0.5 hover:bg-[var(--ray-bg-hover)]"
                >
                  <span>{isZh ? "操作" : "Actions"}</span>
                  <RaycastShortcut keys={["⌘", "K"]} pressed={actionsOpen} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ================================================================
           * Extension Store Grid
           * ================================================================ */
          <div className="space-y-5">
            <div className="ray-surface-card flex flex-wrap items-center justify-between gap-3 rounded-[12px] p-3">
              <div className="flex min-w-0 flex-1 items-center gap-2 px-1">
                <RaycastIcon icon={Search} size="sm" className="text-[var(--ray-ink-muted)]" />
                <input
                  type="text"
                  value={storeQuery}
                  onChange={(e) => setStoreQuery(e.target.value)}
                  placeholder={
                    isZh ? "搜索社区扩展、作者或工具…" : "Search store extensions or authors..."
                  }
                  aria-label={isZh ? "搜索扩展商店" : "Search extension store"}
                  className="min-w-0 flex-1 bg-transparent text-sm text-[var(--ray-ink)] placeholder:text-[var(--ray-ink-subtle)] focus:outline-none"
                />
              </div>

              <RaycastSegmentedControl
                value={storeCat}
                onChange={setStoreCat}
                options={[
                  { value: "all", label: isZh ? "全部" : "All" },
                  { value: "dev", label: isZh ? "工程" : "Dev" },
                  { value: "design", label: isZh ? "设计" : "Design" },
                  { value: "ops", label: isZh ? "运维" : "Ops" },
                ]}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredStore.map((ext) => {
                const installed = installedIds.includes(ext.id);
                return (
                  <article
                    key={ext.id}
                    className="ray-surface-card flex min-w-0 flex-col justify-between gap-4 rounded-[14px] p-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <RaycastAppIcon icon={ext.icon} tone={ext.tone} size="lg" />
                        <span
                          style={{ fontFamily: "var(--ray-font-mono)" }}
                          className="inline-flex items-center gap-1 text-[11px] tabular-nums text-[var(--ray-ink-muted)]"
                        >
                          <RaycastIcon icon={Download} size="xs" />
                          <span>{ext.installs}</span>
                        </span>
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-[var(--ray-ink)]">
                          {isZh ? ext.nameZh : ext.nameEn}
                        </h3>
                        <div
                          style={{ fontFamily: "var(--ray-font-mono)" }}
                          className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] text-[var(--ray-ink-muted)]"
                        >
                          <span>{ext.author}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1 text-[var(--ray-amber)]">
                            <RaycastIcon icon={Star} size="xs" />
                            <span>4.9</span>
                          </span>
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-[var(--ray-ink-secondary)]">
                        {isZh ? ext.descZh : ext.descEn}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <RaycastButton
                        variant={installed ? "glass" : "metal"}
                        size="xs"
                        className="w-full"
                        onClick={() => toggleInstall(ext.id)}
                      >
                        <RaycastIcon icon={installed ? Check : LayoutGrid} size="xs" />
                        <span>
                          {installed
                            ? isZh
                              ? "已安装至启动器"
                              : "Installed"
                            : isZh
                              ? "安装扩展"
                              : "Install Extension"}
                        </span>
                      </RaycastButton>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
