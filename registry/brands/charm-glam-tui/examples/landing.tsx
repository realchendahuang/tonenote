import { ArrowRight, Keyboard, Palette, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import {
  ChmBadgeMark,
  ChmBox,
  ChmButton,
  ChmGradientBar,
  ChmHelpFooter,
  ChmIcon,
  ChmPill,
  ChmSpinner,
  ChmTabs,
  type ChmLocale,
} from "../primitives";

export default function CharmGlamTuiLanding({ locale = "zh" }: { locale?: ChmLocale }) {
  const isZh = locale === "zh";
  const [pane, setPane] = React.useState<"overview" | "deploy" | "themes">("overview");
  const [deployPct, setDeployPct] = React.useState(82);
  const [showHelpToast, setShowHelpToast] = React.useState(false);

  const PILLARS = [
    {
      icon: Terminal,
      pill: "ROUNDED ╭╮",
      title: isZh ? "圆角 Unicode 盒模型" : "Rounded Unicode Box Frames",
      desc: isZh
        ? "以 ╭──╮ 温柔圆角框线配内嵌丝绒紫红标签头，彻底区别于 80 年代 DOS 钴蓝双线硬框。"
        : "Warm ╭──╮ Unicode frames with inline Lipgloss title stickers, completely distinct from 1980s DOS blue screens.",
    },
    {
      icon: Sparkles,
      pill: "TRUECOLOR",
      title: isZh ? "兰花洋红至薄荷青渐变" : "Orchid-to-Mint Gradient Bars",
      desc: isZh
        ? "24-bit 真彩终端美学：兰花洋红、电子紫与赛博薄荷在进度条与盲文加载符间灵动流转。"
        : "24-bit truecolor CLI expression combining vivid orchid, violet, and mint gradients with rhythmic Braille spinners.",
    },
    {
      icon: Keyboard,
      pill: "KEYCAP HELP",
      title: isZh ? "底部快捷键提示条" : "Interactive Keycap Help Footers",
      desc: isZh
        ? "每一屏底部标配 ↑/↓ • enter • / • ? 快捷键提示栏，支持键鼠双模触发，兼顾效率与引导。"
        : "Structured ↑/↓ • enter • / • ? help footers keep every TUI screen self-documenting and keyboard-first.",
    },
  ];

  return (
    <div className="chm-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Main Rounded Lipgloss TUI Showcase */}
        <ChmBox
          borderStyle="rounded"
          title={isZh ? "VelvetCLI v2.4 · 丝绒终端工作室" : "VelvetCLI v2.4 · Glamorous CLI Studio"}
          badge={<ChmSpinner active label={isZh ? "运行中" : "running"} />}
        >
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="min-w-0 space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <ChmBadgeMark />
                  <ChmPill tone="orchid">LIPGLOSS · BUBBLETEA</ChmPill>
                  <ChmPill tone="mint">ADAPTIVECOLOR AA</ChmPill>
                </div>

                <h1 className="chm-display text-[clamp(1.6rem,3.5vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.02em] text-[var(--chm-ink)]">
                  {isZh
                    ? "让现代命令行不再冰冷：圆角框线、真彩渐变与丝绒级键盘手感。"
                    : "Make the command line glamorous: rounded Unicode boxes, vivid gradients, and tactile keycap flows."}
                </h1>

                <p className="text-xs leading-relaxed text-[var(--chm-ink-secondary)] sm:text-sm">
                  {isZh
                    ? "丝绒终端（VelvetCLI）提炼 2020s 现代 Go TUI 美学：用 ╭──╮ 圆角边框、┃ ▸ 高亮光标、兰花紫红至薄荷青渐变进度条与双极 AdaptiveColor 带来令人愉悦的终端生产力体验。"
                    : "VelvetCLI distills 2020s modern Go TUI ergonomics into dual-polarity tokens: ╭──╮ frames, ┃ ▸ cursors, orchid-to-mint progress bars, and clickable Bubbletea help footers."}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <ChmButton
                    variant="orchid"
                    onClick={() => setDeployPct((p) => (p >= 100 ? 40 : Math.min(100, p + 15)))}
                  >
                    <span>{isZh ? "推进部署进度 (+15%)" : "Advance Build (+15%)"}</span>
                    <ChmIcon icon={ArrowRight} size="xs" />
                  </ChmButton>
                  <ChmButton variant="outline" onClick={() => setShowHelpToast((v) => !v)}>
                    <ChmIcon icon={Palette} size="xs" />
                    <span>
                      {showHelpToast
                        ? isZh
                          ? "隐藏快捷键说明"
                          : "Hide Keymap"
                        : isZh
                          ? "查看 ? 快捷键"
                          : "Toggle ? Keymap"}
                    </span>
                  </ChmButton>
                </div>

                <ChmGradientBar
                  value={deployPct}
                  label={
                    isZh
                      ? "velvet deploy --edge-global (真彩进度)"
                      : "velvet deploy --edge-global (truecolor bar)"
                  }
                />
              </div>

              {/* Right Interactive Bubbletea Preview Pane */}
              <div className="min-w-0 lg:col-span-5">
                <ChmBox
                  borderStyle="rounded"
                  title={isZh ? "交互预览 · TUI 视图" : "interactive · tui view"}
                  elevated
                >
                  <div className="space-y-3">
                    <ChmTabs
                      value={pane}
                      onChange={setPane}
                      options={[
                        { value: "overview", label: isZh ? "概览" : "Overview" },
                        { value: "deploy", label: isZh ? "发布" : "Deploy" },
                        { value: "themes", label: isZh ? "双极色" : "Adaptive" },
                      ]}
                    />

                    {pane === "overview" ? (
                      <div className="space-y-1.5 text-xs">
                        <div
                          style={{
                            borderLeftColor: "var(--chm-orchid)",
                            backgroundColor: "var(--chm-orchid-soft)",
                          }}
                          className="flex items-center justify-between border-l-[3px] px-2.5 py-1.5 font-bold text-[var(--chm-orchid-text)]"
                        >
                          <span>▸ velvet init --glam</span>
                          <span className="text-[11px] text-[var(--chm-mint-text)]">READY</span>
                        </div>
                        <div className="flex items-center justify-between px-3 py-1 text-[var(--chm-ink-secondary)]">
                          <span> velvet lint --wcag</span>
                          <span className="text-[11px] text-[var(--chm-ink-muted)]">4.5:1+</span>
                        </div>
                        <div className="flex items-center justify-between px-3 py-1 text-[var(--chm-ink-secondary)]">
                          <span> velvet ship --cdn</span>
                          <span className="text-[11px] text-[var(--chm-peach-text)]">QUEUE</span>
                        </div>
                      </div>
                    ) : null}

                    {pane === "deploy" ? (
                      <div className="space-y-2.5 text-xs text-[var(--chm-ink-secondary)]">
                        <div className="flex items-center justify-between">
                          <span>edge-tokyo-01</span>
                          <ChmPill tone="mint">✓ 28ms</ChmPill>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>edge-frankfurt-02</span>
                          <ChmPill tone="mint">✓ 41ms</ChmPill>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>edge-sfo-03</span>
                          <ChmPill tone="orchid">⠋ syncing</ChmPill>
                        </div>
                      </div>
                    ) : null}

                    {pane === "themes" ? (
                      <div className="space-y-2 text-xs text-[var(--chm-ink-secondary)]">
                        <div>
                          <strong className="text-[var(--chm-orchid-text)]">Dark:</strong> #111019
                          Obsidian Plum + #FF6BC4 Orchid
                        </div>
                        <div>
                          <strong className="text-[var(--chm-violet-text)]">Light:</strong> #FAF8FF
                          Alabaster Lilac + #A61B74 Plum
                        </div>
                      </div>
                    ) : null}
                  </div>
                </ChmBox>
              </div>
            </div>

            {showHelpToast ? (
              <div
                style={{
                  borderColor: "var(--chm-violet)",
                  backgroundColor: "var(--chm-violet-soft)",
                }}
                className="rounded-[5px] border px-3.5 py-2.5 text-xs text-[var(--chm-violet-text)]"
              >
                <strong>{isZh ? "快捷键提示 (?): " : "Keymap (?): "}</strong>
                {isZh
                  ? "点击下方任何键帽可直接切换页签、推进渐变进度条或收起本帮助条。"
                  : "Click any keycap in the footer below to cycle tabs, step the gradient bar, or toggle this help banner."}
              </div>
            ) : null}

            {/* Signature Interactive Bubbletea Help Footer */}
            <ChmHelpFooter
              items={[
                {
                  keycap: "tab",
                  label: isZh ? "切换子视图" : "next pane",
                  onClick: () =>
                    setPane((p) =>
                      p === "overview" ? "deploy" : p === "deploy" ? "themes" : "overview"
                    ),
                },
                {
                  keycap: "enter",
                  label: isZh ? "推进部署" : "advance",
                  onClick: () => setDeployPct((p) => (p >= 100 ? 40 : Math.min(100, p + 15))),
                },
                {
                  keycap: "?",
                  label: isZh ? "帮助" : "toggle help",
                  onClick: () => setShowHelpToast((v) => !v),
                },
                { keycap: "q", label: isZh ? "退出" : "quit" },
              ]}
            />
          </div>
        </ChmBox>

        {/* Three Glam CLI Pillars */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map((item) => (
            <ChmBox key={item.pill} borderStyle="rounded" elevated>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span
                  style={{
                    backgroundColor: "var(--chm-orchid-soft)",
                    color: "var(--chm-orchid-text)",
                    borderColor: "var(--chm-orchid)",
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-[5px] border"
                >
                  <ChmIcon icon={item.icon} size="sm" />
                </span>
                <ChmPill tone="violet">{item.pill}</ChmPill>
              </div>
              <h2 className="chm-display text-base font-bold text-[var(--chm-ink)]">
                {item.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--chm-ink-secondary)]">
                {item.desc}
              </p>
            </ChmBox>
          ))}
        </section>
      </div>
    </div>
  );
}
