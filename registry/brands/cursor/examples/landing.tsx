import {
  ArrowRight,
  Check,
  Command,
  FileCode2,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  CrsBadge,
  CrsButton,
  CrsDiffLine,
  CrsIcon,
  CrsKbd,
  CrsPanel,
  TraceMark,
} from "../primitives";

export default function CursorLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tabAccepted, setTabAccepted] = React.useState(false);
  const [cmdkOpen, setCmdkOpen] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState<"tab" | "diff">("tab");

  const features = [
    {
      icon: Zap,
      shortcut: "Tab",
      title: isZh ? "多行幽灵预测补全" : "Multi-Line Ghost Tab",
      desc: isZh
        ? "读取相邻符号与最近编辑轨迹，以克制灰阶幽灵文本预览下一次光标跳转与完整代码块。"
        : "Predicts your next cursor jump and multi-line edit from local symbols, rendered in calm ghost typography.",
    },
    {
      icon: Command,
      shortcut: "⌘K",
      title: isZh ? "原地悬浮 ⌘K 精准改写" : "Inline Floating ⌘K Edits",
      desc: isZh
        ? "在选中代码正上方唤起轻量输入胶囊，直接在行间呈现翠绿/玫瑰 Diff 丝带，无需切出视口。"
        : "Summon a floating prompt pill directly over selected lines with emerald/rose inline diff ribbons.",
    },
    {
      icon: Layers,
      shortcut: "⌘I",
      title: isZh ? "多文件 Agent 审校面板" : "Multi-File Agent Review",
      desc: isZh
        ? "跨仓库同步规划与改写，逐文件查看 +N/−M 统计并按块 Accept 或 Reject，全程可回滚。"
        : "Coordinate cross-repo edits with per-file +N/−M diffs and granular hunk-level Accept or Reject.",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--crs-bg-canvas)",
        color: "var(--crs-ink)",
        fontFamily: "var(--crs-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top IDE Marketing Bar */}
      <header className="border-b border-[var(--crs-border)] px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-5">
            <div className="inline-flex items-center gap-2">
              <TraceMark className="h-6 w-6 text-[var(--crs-ink)]" />
              <span className="text-sm font-semibold tracking-[-0.02em]">
                {isZh ? "痕码 TraceIDE" : "TraceIDE"}
              </span>
            </div>
            <nav className="hidden items-center gap-1 md:flex">
              {(isZh
                ? ["功能", "定价", "企业隐私", "更新日志"]
                : ["Features", "Pricing", "Privacy", "Changelog"]
              ).map((item) => (
                <button
                  key={item}
                  type="button"
                  className="crs-btn cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium text-[var(--crs-ink-secondary)] hover:bg-[var(--crs-bg-hover)] hover:text-[var(--crs-ink)]"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <CrsButton variant="ghost" size="sm" className="hidden sm:inline-flex">
              {isZh ? "登录" : "Sign in"}
            </CrsButton>
            <CrsButton variant="primary" size="sm">
              <span>{isZh ? "下载桌面版" : "Download IDE"}</span>
              <CrsIcon icon={ArrowRight} size="xs" />
            </CrsButton>
          </div>
        </div>
      </header>

      {/* Hero + Interactive Editor Window */}
      <section className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-5 text-center">
          <div className="flex justify-center">
            <CrsBadge tone="accent">
              <CrsIcon icon={Sparkles} size="xs" />
              <span>{isZh ? "TraceIDE 2.4 · 暖炭代码光幕" : "TraceIDE 2.4 · Built for flow"}</span>
            </CrsBadge>
          </div>
          <h1 className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {isZh ? "为深度编码而生的 AI 代码编辑器" : "The AI code editor built for flow"}
          </h1>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[var(--crs-ink-secondary)] sm:text-base">
            {isZh
              ? "在温润黑曜画布中专注每一行代码：毫秒级 Tab 幽灵补全、原地 ⌘K 改写丝带与透明可控的多文件 Agent 审校。"
              : "Stay inside your codebase with warm charcoal clarity: instant Tab ghost completions, inline ⌘K diffs, and verifiable multi-file agent review."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <CrsButton variant="primary" size="md">
              <CrsIcon icon={Terminal} size="sm" />
              <span>{isZh ? "免费下载 macOS 版" : "Download for macOS"}</span>
            </CrsButton>
            <CrsButton
              variant="outline"
              size="md"
              onClick={() => setActiveTab((t) => (t === "tab" ? "diff" : "tab"))}
            >
              <span>
                {activeTab === "tab"
                  ? isZh
                    ? "切换 ⌘K Diff 预览"
                    : "Preview ⌘K Diff"
                  : isZh
                    ? "切换 Tab 补全预览"
                    : "Preview Tab Ghost"}
              </span>
            </CrsButton>
          </div>
        </div>

        {/* Live Interactive Editor Frame */}
        <div
          style={{
            backgroundColor: "var(--crs-bg-panel)",
            borderColor: "var(--crs-border-strong)",
            borderRadius: "var(--crs-radius-lg)",
            boxShadow: "var(--crs-shadow-composer)",
          }}
          className="overflow-hidden border"
        >
          {/* Editor Titlebar & File Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--crs-border)] px-3.5 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex items-center gap-1.5 pr-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--crs-border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--crs-border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--crs-border-strong)]" />
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("tab")}
                style={{
                  backgroundColor: activeTab === "tab" ? "var(--crs-bg-elevated)" : "transparent",
                  color: activeTab === "tab" ? "var(--crs-ink)" : "var(--crs-ink-muted)",
                  borderRadius: "var(--crs-radius-xs)",
                }}
                className="crs-btn inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 font-mono text-[11px]"
              >
                <CrsIcon icon={FileCode2} size="xs" />
                <span>indexer.ts</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("diff")}
                style={{
                  backgroundColor: activeTab === "diff" ? "var(--crs-bg-elevated)" : "transparent",
                  color: activeTab === "diff" ? "var(--crs-ink)" : "var(--crs-ink-muted)",
                  borderRadius: "var(--crs-radius-xs)",
                }}
                className="crs-btn inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 font-mono text-[11px]"
              >
                <CrsIcon icon={GitBranch} size="xs" />
                <span>stream.ts</span>
                <span className="text-[var(--crs-diff-add-ink)]">+3</span>
              </button>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[var(--crs-ink-muted)]">
              <CrsIcon icon={ShieldCheck} size="xs" className="text-[var(--crs-diff-add-ink)]" />
              <span>{isZh ? "隐私模式已启用" : "Privacy Mode On"}</span>
            </div>
          </div>

          {/* Code Stage */}
          <div style={{ backgroundColor: "var(--crs-bg-canvas)" }} className="space-y-4 p-4 sm:p-5">
            {activeTab === "tab" ? (
              <div className="space-y-3">
                <div
                  style={{ fontFamily: "var(--crs-font-mono)" }}
                  className="overflow-x-auto text-xs leading-6"
                >
                  <div className="flex gap-3">
                    <span className="crs-tabular w-6 shrink-0 text-right text-[var(--crs-ink-muted)]">
                      14
                    </span>
                    <span className="text-[var(--crs-ink-secondary)]">
                      export function rankSymbols(query: string, symbols: SymbolNode[]) {"{"}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <span className="crs-tabular w-6 shrink-0 text-right text-[var(--crs-ink-muted)]">
                      15
                    </span>
                    <span className="text-[var(--crs-ink)]">
                      {"  "}const needle = query.trim().toLowerCase();
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <span className="crs-tabular w-6 shrink-0 text-right text-[var(--crs-ink-muted)]">
                      16
                    </span>
                    <span className="whitespace-pre">
                      <span className="text-[var(--crs-ink)]">{"  "}if (!needle) </span>
                      <span
                        style={{
                          color: tabAccepted ? "var(--crs-ink)" : "var(--crs-ink-ghost)",
                        }}
                        className={tabAccepted ? "crs-diff-settle" : "crs-ghost-in italic"}
                      >
                        return symbols.slice(0, 12);
                      </span>
                      <span
                        style={{ backgroundColor: "var(--crs-accent)" }}
                        className="crs-caret ml-0.5 inline-block h-3.5 w-[2px] align-middle"
                      />
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <span className="crs-tabular w-6 shrink-0 text-right text-[var(--crs-ink-muted)]">
                      17
                    </span>
                    <span
                      style={{
                        color: tabAccepted ? "var(--crs-ink)" : "var(--crs-ink-ghost)",
                      }}
                      className={
                        tabAccepted
                          ? "crs-diff-settle whitespace-pre"
                          : "crs-ghost-in whitespace-pre italic"
                      }
                    >
                      {"  "}return symbols.filter((s) =&gt; s.path.includes(needle));
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <span className="crs-tabular w-6 shrink-0 text-right text-[var(--crs-ink-muted)]">
                      18
                    </span>
                    <span className="text-[var(--crs-ink-secondary)]">{"}"}</span>
                  </div>
                </div>

                {/* Ghost Accept Hint Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--crs-border)] pt-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--crs-ink-secondary)]">
                    <CrsKbd>Tab</CrsKbd>
                    <span>
                      {tabAccepted
                        ? isZh
                          ? "已采纳 2 行幽灵预测补全"
                          : "Accepted 2-line ghost completion"
                        : isZh
                          ? "预测接下来的 2 行代码（trace-fast-tab · 42ms）"
                          : "2-line ghost completion ready (trace-fast-tab · 42ms)"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {tabAccepted ? (
                      <CrsButton variant="outline" size="xs" onClick={() => setTabAccepted(false)}>
                        <span>{isZh ? "撤销预览" : "Reset"}</span>
                      </CrsButton>
                    ) : (
                      <CrsButton variant="primary" size="xs" onClick={() => setTabAccepted(true)}>
                        <CrsIcon icon={Check} size="xs" />
                        <span>{isZh ? "按 Tab 采纳" : "Accept Tab"}</span>
                      </CrsButton>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Floating ⌘K Inline Composer Pill */}
                {cmdkOpen ? (
                  <div
                    style={{
                      backgroundColor: "var(--crs-bg-composer)",
                      borderColor: "var(--crs-border-strong)",
                      borderRadius: "var(--crs-radius-lg)",
                      boxShadow: "var(--crs-shadow-composer)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-2 text-xs">
                      <CrsKbd>⌘K</CrsKbd>
                      <span className="truncate text-[var(--crs-ink)]">
                        {isZh
                          ? "为流式请求补充超时中止与清理"
                          : "Add timeout AbortSignal and cleanup"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CrsBadge tone="accent">trace-composer-2</CrsBadge>
                      <CrsButton variant="ghost" size="xs" onClick={() => setCmdkOpen(false)}>
                        <CrsKbd>Esc</CrsKbd>
                      </CrsButton>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-end">
                    <CrsButton variant="subtle" size="xs" onClick={() => setCmdkOpen(true)}>
                      <CrsKbd>⌘K</CrsKbd>
                      <span>{isZh ? "重新唤起输入胶囊" : "Reopen ⌘K"}</span>
                    </CrsButton>
                  </div>
                )}

                <div className="overflow-hidden rounded-[6px] border border-[var(--crs-border)] py-1">
                  <CrsDiffLine
                    lineNo={31}
                    type="ctx"
                    code="export async function openStream(url: string) {"
                  />
                  <CrsDiffLine lineNo={32} type="del" code="  const res = await fetch(url);" />
                  <CrsDiffLine
                    lineNo={32}
                    type="add"
                    code="  const ctrl = new AbortController();"
                  />
                  <CrsDiffLine
                    lineNo={33}
                    type="add"
                    code="  const timer = setTimeout(() => ctrl.abort(), 8000);"
                  />
                  <CrsDiffLine
                    lineNo={34}
                    type="add"
                    code="  const res = await fetch(url, { signal: ctrl.signal });"
                  />
                  <CrsDiffLine
                    lineNo={35}
                    type="ctx"
                    code="  return { res, dispose: () => clearTimeout(timer) };"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3 Engineering Pillars */}
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <CrsPanel key={f.title} className="min-w-0 space-y-2.5 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--crs-border-strong)] bg-[var(--crs-bg-elevated)] text-[var(--crs-ink)]">
                  <CrsIcon icon={f.icon} size="md" />
                </div>
                <CrsKbd>{f.shortcut}</CrsKbd>
              </div>
              <h2 className="text-sm font-semibold text-[var(--crs-ink)]">{f.title}</h2>
              <p className="text-xs leading-relaxed text-[var(--crs-ink-secondary)]">{f.desc}</p>
            </CrsPanel>
          ))}
        </div>
      </section>
    </div>
  );
}
