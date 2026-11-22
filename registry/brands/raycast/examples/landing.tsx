import * as React from "react";
import {
  AppWindow,
  ArrowRight,
  Calculator,
  Check,
  Clipboard,
  Code2,
  Command,
  CornerDownLeft,
  Download,
  GitPullRequest,
  LayoutGrid,
  Search,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import {
  RaycastAppIcon,
  RaycastButton,
  RaycastIcon,
  RaycastKbd,
  RaycastPrismMark,
  RaycastShortcut,
  RaycastTag,
  type RaycastLocale,
  type RaycastTone,
} from "../primitives";

interface HeroCommand {
  id: string;
  titleZh: string;
  titleEn: string;
  subZh: string;
  subEn: string;
  categoryZh: string;
  categoryEn: string;
  keys: string[];
  tone: RaycastTone;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

const HERO_COMMANDS: HeroCommand[] = [
  {
    id: "ai-ask",
    titleZh: "向 Quick-Ask AI 提问当前剪贴板",
    titleEn: "Ask Quick-Ask AI about Clipboard",
    subZh: "本地上下文 · 180ms 首字响应",
    subEn: "Local context · 180ms TTFT",
    categoryZh: "AI 指令",
    categoryEn: "AI Command",
    keys: ["⌘", "J"],
    tone: "crimson",
    icon: Sparkles,
  },
  {
    id: "clipboard",
    titleZh: "打开剪贴板历史记录",
    titleEn: "Search Clipboard History",
    subZh: "保留最近 90 天代码片段与配色",
    subEn: "90-day searchable code & color history",
    categoryZh: "系统工具",
    categoryEn: "Utility",
    keys: ["⌥", "V"],
    tone: "blue",
    icon: Clipboard,
  },
  {
    id: "window-left",
    titleZh: "窗口分屏 · 左半屏对齐",
    titleEn: "Window Management · Left Half",
    subZh: "零延迟原生 macOS 窗口贴靠",
    subEn: "Zero-latency native window snapping",
    categoryZh: "窗口管理",
    categoryEn: "Windows",
    keys: ["⌃", "⌥", "←"],
    tone: "purple",
    icon: AppWindow,
  },
  {
    id: "github-pr",
    titleZh: "查看待审 GitHub Pull Requests",
    titleEn: "My Open GitHub Pull Requests",
    subZh: "3 个待合并 · forge-core 仓库",
    subEn: "3 awaiting review · forge-core",
    categoryZh: "扩展插件",
    categoryEn: "Extension",
    keys: ["!", "p", "r"],
    tone: "green",
    icon: GitPullRequest,
  },
  {
    id: "calc",
    titleZh: "快速换算 · 24rem to px (= 384px)",
    titleEn: "Quick Calc · 24rem to px (= 384px)",
    subZh: "自然语言时间、汇率与单位计算",
    subEn: "Natural-language time, FX & unit math",
    categoryZh: "计算器",
    categoryEn: "Calculator",
    keys: ["↵"],
    tone: "amber",
    icon: Calculator,
  },
];

const COPY = {
  zh: {
    brand: "Raybar",
    nav: ["功能", "扩展商店", "AI 助手", "团队版", "更新日志"],
    navCta: "下载",
    pill: "v1.92 发布 · 支持本地 MCP 扩展与极速 Quick-Ask",
    headlineA: "通往一切工作流的",
    headlineB: "极速快捷键入口。",
    subhead:
      "一个常驻黑曜石磨砂浮层的 macOS 命令启动器。聚合脚本、剪贴板、窗口管理与 1,800+ 社区扩展，让双手无需离开键盘。",
    ctaPrimary: "下载 macOS 版",
    ctaSecondary: "浏览扩展商店",
    versionNote: "macOS 14+ · Apple Silicon 原生 · 仅 28 MB",
    searchPlaceholder: "输入指令、插件或表达式（试试输入 AI / 窗口 / PR）…",
    emptySearch: "未找到匹配指令，按 ↵ 可转交 AI Quick-Ask 处理",
    footerHint: "点击命令立即运行",
    footerOpen: "运行",
    footerActions: "操作菜单",
    ranPrefix: "已执行命令：",
    bentoEyebrow: "为毫秒级键盘肌肉记忆而打造",
    bentoTitle: "把所有零碎操作，收束进一扇磨砂窗口",
    bentoCards: [
      {
        tag: "Extensions · 扩展生态",
        title: "1,800+ React/TypeScript 原生扩展",
        body: "从 GitHub PR 审批到 Docker 容器重启，零弹窗切换即可完成工程闭环。",
        stat: "1,842 已验证扩展",
      },
      {
        tag: "Clipboard & Snippets · 记忆库",
        title: "剪贴板与动态代码片段瞬时展开",
        body: "支持图片、Hex 色彩与 SQL 模板，键入短码如 ;pr 自动填充剪贴板上下文。",
        stat: "0.4ms 本地全文检索",
      },
      {
        tag: "Window Snap · 原生分屏",
        title: "三键完成多屏布局编排",
        body: "无需拖拽窗口边缘，用统一快捷键在双 5K 显示器之间精准排列终端与浏览器。",
        stat: "16 种内置分屏网格",
      },
    ],
    metrics: [
      { k: "冷启动唤醒", v: "11ms" },
      { k: "模糊检索耗时", v: "0.8ms" },
      { k: "常驻内存占用", v: "46 MB" },
      { k: "每日触发节省", v: "42 min" },
    ],
  },
  en: {
    brand: "Raybar",
    nav: ["Features", "Store", "AI", "Teams", "Changelog"],
    navCta: "Download",
    pill: "Release v1.92 · Local MCP Extensions & Instant Quick-Ask",
    headlineA: "Your shortcut to",
    headlineB: "everything.",
    subhead:
      "A blazing-fast frosted macOS command launcher. Unify scripts, clipboard history, window snapping, and 1,800+ extensions without lifting your hands off the keyboard.",
    ctaPrimary: "Download for Mac",
    ctaSecondary: "Browse Extensions",
    versionNote: "macOS 14+ · Apple Silicon Native · 28 MB",
    searchPlaceholder: "Search commands, extensions, or math (try AI, Window, PR)...",
    emptySearch: "No matching command. Press ↵ to route directly to AI Quick-Ask.",
    footerHint: "Click any row to execute",
    footerOpen: "Open",
    footerActions: "Actions",
    ranPrefix: "Executed command:",
    bentoEyebrow: "Engineered for millisecond muscle memory",
    bentoTitle: "Every daily workflow, collapsed into one frosted bar",
    bentoCards: [
      {
        tag: "Extensions · Open Ecosystem",
        title: "1,800+ Native TypeScript Extensions",
        body: "Approve GitHub PRs, inspect Linear issues, or restart Docker containers directly inside one launcher.",
        stat: "1,842 verified packs",
      },
      {
        tag: "Clipboard & Snippets · Recall",
        title: "Instant Clipboard History & Smart Snippets",
        body: "Search images, hex colors, and code blocks across 90 days, or type ;sql to expand dynamic templates.",
        stat: "0.4ms local index",
      },
      {
        tag: "Window Snap · Spatial Flow",
        title: "Choreograph Multi-Display Layouts by Key",
        body: "Snap terminals, docs, and browsers across ultrawide displays without reaching for the trackpad.",
        stat: "16 built-in presets",
      },
    ],
    metrics: [
      { k: "Wake Latency", v: "11ms" },
      { k: "Fuzzy Match", v: "0.8ms" },
      { k: "Resident RAM", v: "46 MB" },
      { k: "Saved Daily", v: "42 min" },
    ],
  },
};

export default function RaycastLanding({ locale = "zh" }: { locale?: RaycastLocale }) {
  const isZh = locale === "zh";
  const t = COPY[locale];

  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(HERO_COMMANDS[0].id);
  const [toast, setToast] = React.useState<string | null>(null);
  const [downloaded, setDownloaded] = React.useState(false);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HERO_COMMANDS;
    return HERO_COMMANDS.filter((item) => {
      const hay = `${item.titleZh} ${item.titleEn} ${item.subZh} ${item.subEn} ${item.categoryZh} ${item.categoryEn}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  const activeId = filtered.some((f) => f.id === selectedId)
    ? selectedId
    : filtered[0]?.id ?? "";

  const runCommand = (cmd: HeroCommand) => {
    setSelectedId(cmd.id);
    setToast(`${t.ranPrefix} ${isZh ? cmd.titleZh : cmd.titleEn}`);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ray-bg)",
        color: "var(--ray-ink)",
      }}
      className="ray-root-type ray-ambient-hero min-h-full overflow-x-clip"
    >
      {/* Top Frosted Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--ray-header-bg)",
          borderColor: "var(--ray-border-subtle)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
        className="sticky top-0 z-20 border-b"
      >
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight">
            <RaycastPrismMark className="h-5 w-5" />
            <span>{t.brand}</span>
          </div>

          <nav className="hidden items-center gap-5 md:flex">
            {t.nav.map((item) => (
              <span
                key={item}
                className="ray-micro cursor-pointer text-[13px] text-[var(--ray-ink-muted)] hover:text-[var(--ray-ink)]"
              >
                {item}
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <RaycastShortcut keys={["⌘", "Space"]} className="hidden sm:inline-flex" />
            <RaycastButton
              variant="metal"
              size="xs"
              onClick={() => setDownloaded((d) => !d)}
            >
              <RaycastIcon icon={downloaded ? Check : Download} size="xs" />
              <span>{downloaded ? (isZh ? "已就绪" : "Ready") : t.navCta}</span>
            </RaycastButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        {/* Hero Copy + Coral-Crimson Announcement Pill */}
        <section className="mx-auto max-w-3xl space-y-6 text-center">
          <div className="flex justify-center">
            <span
              style={{
                backgroundColor: "var(--ray-crimson-soft)",
                borderColor: "var(--ray-crimson-border)",
                color: "var(--ray-crimson-text)",
              }}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
            >
              <RaycastIcon icon={Sparkles} size="xs" />
              <span className="truncate">{t.pill}</span>
            </span>
          </div>

          <h1 className="text-4xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-6xl">
            <span className="block">{t.headlineA}</span>
            <span
              style={{
                backgroundImage:
                  "linear-gradient(90deg, var(--ray-ink) 0%, var(--ray-crimson) 100%)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
              className="block"
            >
              {t.headlineB}
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--ray-ink-secondary)] sm:text-base">
            {t.subhead}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <RaycastButton
              variant="metal"
              size="md"
              onClick={() => setDownloaded(true)}
            >
              <RaycastIcon icon={downloaded ? Check : Download} size="sm" />
              <span>{downloaded ? (isZh ? "安装包已开始下载" : "Installer Ready (.dmg)") : t.ctaPrimary}</span>
            </RaycastButton>
            <RaycastButton
              variant="glass"
              size="md"
              onClick={() => setQuery("PR")}
            >
              <RaycastIcon icon={LayoutGrid} size="sm" />
              <span>{t.ctaSecondary}</span>
              <RaycastIcon icon={ArrowRight} size="xs" />
            </RaycastButton>
          </div>

          <p
            style={{ fontFamily: "var(--ray-font-mono)" }}
            className="text-[11.5px] text-[var(--ray-ink-muted)]"
          >
            {t.versionNote}
          </p>
        </section>

        {/* Signature Frosted Floating Command Launcher Centerpiece */}
        <section className="relative mx-auto max-w-3xl">
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 68% 58% at 50% 42%, rgba(255, 99, 99, 0.24) 0%, rgba(229, 72, 77, 0.08) 48%, transparent 75%)",
            }}
            className="pointer-events-none absolute -inset-6 rounded-[28px]"
          />

          <div className="ray-launcher-shell ray-launcher-enter relative overflow-hidden rounded-[14px]">
            {/* Search Bar */}
            <div
              style={{ borderColor: "var(--ray-border-subtle)" }}
              className="flex items-center gap-2.5 border-b px-4 py-3.5"
            >
              <RaycastIcon icon={Search} size="md" className="text-[var(--ray-crimson)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--ray-ink)] placeholder:text-[var(--ray-ink-subtle)] focus:outline-none sm:text-[15px]"
              />
              {query ? (
                <RaycastButton variant="ghost" size="xs" onClick={() => setQuery("")}>
                  {isZh ? "清除" : "Clear"}
                </RaycastButton>
              ) : (
                <RaycastShortcut keys={["⌘", "Space"]} className="hidden sm:inline-flex" />
              )}
            </div>

            {/* Command List */}
            <div className="space-y-0.5 p-2">
              {filtered.length === 0 ? (
                <div className="px-3 py-6 text-center text-xs text-[var(--ray-ink-muted)]">
                  {t.emptySearch}
                </div>
              ) : (
                filtered.map((cmd) => {
                  const selected = cmd.id === activeId;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      onMouseEnter={() => setSelectedId(cmd.id)}
                      style={{
                        backgroundColor: selected ? "var(--ray-bg-selected)" : "transparent",
                      }}
                      className="ray-row flex w-full min-w-0 items-center justify-between gap-3 rounded-[9px] px-3 py-2.5 text-left"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <RaycastAppIcon icon={cmd.icon} tone={cmd.tone} size="sm" />
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-medium text-[var(--ray-ink)]">
                            {isZh ? cmd.titleZh : cmd.titleEn}
                          </div>
                          <div className="truncate text-xs text-[var(--ray-ink-muted)]">
                            {isZh ? cmd.subZh : cmd.subEn}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden text-[11px] text-[var(--ray-ink-subtle)] sm:inline">
                          {isZh ? cmd.categoryZh : cmd.categoryEn}
                        </span>
                        <RaycastShortcut keys={cmd.keys} pressed={selected} />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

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
                <span className="truncate">{toast ?? t.footerHint}</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span>{t.footerOpen}</span>
                  <RaycastKbd>
                    <RaycastIcon icon={CornerDownLeft} size="xs" />
                  </RaycastKbd>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span>{t.footerActions}</span>
                  <RaycastShortcut keys={["⌘", "K"]} />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Telemetry Strip */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {t.metrics.map((m) => (
            <div
              key={m.k}
              className="ray-surface-card min-w-0 rounded-[12px] p-4 text-center"
            >
              <div
                style={{ fontFamily: "var(--ray-font-mono)", color: "var(--ray-ink)" }}
                className="text-xl font-semibold tabular-nums sm:text-2xl"
              >
                {m.v}
              </div>
              <div className="mt-1 text-xs text-[var(--ray-ink-muted)]">{m.k}</div>
            </div>
          ))}
        </section>

        {/* Bento Feature Cards */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <span
              style={{ fontFamily: "var(--ray-font-mono)", color: "var(--ray-crimson-text)" }}
              className="text-[11px] uppercase tracking-wider"
            >
              {t.bentoEyebrow}
            </span>
            <h2 className="text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
              {t.bentoTitle}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.bentoCards.map((card, idx) => {
              const IconComp = idx === 0 ? Terminal : idx === 1 ? Code2 : Zap;
              const tone: RaycastTone = idx === 0 ? "crimson" : idx === 1 ? "blue" : "purple";
              return (
                <article
                  key={card.title}
                  className="ray-surface-card ray-ambient-panel flex min-w-0 flex-col justify-between gap-5 rounded-[14px] p-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <RaycastAppIcon icon={IconComp} tone={tone} size="md" />
                      <RaycastTag tone={tone} dot={false}>
                        {card.stat}
                      </RaycastTag>
                    </div>
                    <div
                      style={{ fontFamily: "var(--ray-font-mono)" }}
                      className="text-[11px] text-[var(--ray-ink-muted)]"
                    >
                      {card.tag}
                    </div>
                    <h3 className="text-base font-semibold tracking-tight text-[var(--ray-ink)]">
                      {card.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--ray-ink-secondary)]">
                      {card.body}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ray-crimson-text)]">
                    <RaycastIcon icon={Command} size="xs" />
                    <span>{isZh ? "一键直达工作流" : "Trigger in one keystroke"}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
