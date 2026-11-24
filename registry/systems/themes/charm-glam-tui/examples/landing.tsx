import {
  ArrowRight,
  Check,
  Copy,
  Keyboard,
  Layers,
  Palette,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  ChmBadgeMark,
  ChmBox,
  ChmButton,
  ChmGradientBar,
  ChmHelpFooter,
  ChmIcon,
  ChmInput,
  ChmKeycap,
  ChmPill,
  ChmSpinner,
  ChmTabs,
  type ChmBorderStyle,
  type ChmLocale,
  type ChmPadding,
} from "../primitives";

type LandingPane = "deploy" | "fuzzy" | "adaptive" | "glamour";
type PlaygroundGrad = "classic" | "gum-rose" | "mint-violet";

const PLAYGROUND_GRADIENTS: Record<
  PlaygroundGrad,
  { zh: string; en: string; stops: string; css: string }
> = {
  classic: {
    zh: "Charm 经典 (粉 → 紫 → 薄荷)",
    en: "Charm Classic (#FF75B5 → #7D56F4 → #04B575)",
    stops: "#FF75B5 → #7D56F4 → #04B575",
    css: "linear-gradient(90deg, #ff75b5 0%, #7d56f4 52%, #04b575 100%)",
  },
  "gum-rose": {
    zh: "Gum 玫瑰 (玫瑰红 → 丝绒紫)",
    en: "Gum Rose (#F25D94 → #7D56F4)",
    stops: "#F25D94 → #7D56F4 → #FF75B5",
    css: "linear-gradient(90deg, #f25d94 0%, #7d56f4 58%, #ff75b5 100%)",
  },
  "mint-violet": {
    zh: "薄荷脉冲 (薄荷青 → 丝绒紫)",
    en: "Mint Pulse (#04B575 → #7D56F4)",
    stops: "#04B575 → #7D56F4 → #FF75B5",
    css: "linear-gradient(90deg, #04b575 0%, #7d56f4 55%, #ff75b5 100%)",
  },
};

const FUZZY_PACKAGES = [
  {
    name: "charmbracelet/lipgloss",
    ver: "v1.1.0",
    noteZh: "声明式边框、内边距与 AdaptiveColor 样式引擎",
    noteEn: "Declarative borders, padding & AdaptiveColor engine",
    accent: "#7D56F4",
  },
  {
    name: "charmbracelet/bubbletea",
    ver: "v1.3.4",
    noteZh: "Elm 架构 TUI 运行时与键盘事件循环",
    noteEn: "Elm-architecture TUI runtime & keycap event loop",
    accent: "#FF75B5",
  },
  {
    name: "charmbracelet/gum",
    ver: "v0.16.0",
    noteZh: "丝绒风格 Shell 交互选择器、输入框与旋转器",
    noteEn: "Glamorous shell choosers, filters & spinners",
    accent: "#F25D94",
  },
  {
    name: "charmbracelet/huh",
    ver: "v0.7.0",
    noteZh: "可校验 CLI 多步表单与键盘无障碍焦点",
    noteEn: "Validated interactive terminal forms & keymaps",
    accent: "#04B575",
  },
];

export default function CharmGlamTuiLanding({ locale = "zh" }: { locale?: ChmLocale }) {
  const isZh = locale === "zh";
  const [pane, setPane] = React.useState<LandingPane>("deploy");
  const [deployPct, setDeployPct] = React.useState(84);
  const [selectedPkg, setSelectedPkg] = React.useState(0);
  const [installedPkgs, setInstalledPkgs] = React.useState<string[]>(["charmbracelet/lipgloss"]);
  const [showHelpToast, setShowHelpToast] = React.useState(false);

  // Live Lip Gloss Border & Gradient Playground state
  const [pgBorder, setPgBorder] = React.useState<ChmBorderStyle>("rounded");
  const [pgPad, setPgPad] = React.useState<ChmPadding>("cozy");
  const [pgGrad, setPgGrad] = React.useState<PlaygroundGrad>("classic");
  const [copiedSnippet, setCopiedSnippet] = React.useState(false);

  // Interactive Quick Command Bar
  const [cmdText, setCmdText] = React.useState("velvet deploy --edge --glam");
  const [cmdOutput, setCmdOutput] = React.useState<string>(
    isZh
      ? "✓ 已载入 Charmbracelet 真彩色阶 (#7D56F4 / #FF75B5 / #04B575 / #FFFDF5)"
      : "✓ Loaded canonical Charm truecolor palette (#7D56F4 / #FF75B5 / #04B575 / #FFFDF5)"
  );

  const PILLARS = [
    {
      icon: Terminal,
      pill: "ROUNDED ╭╮",
      title: isZh ? "Lip Gloss 四形态盒框" : "4-Style Lip Gloss Frames",
      desc: isZh
        ? "支持 ╭╮ rounded、┏┓ thick、╔╗ double 与 ┌┐ normal 边框切换，配 #7D56F4 丝绒紫内嵌标题栏。"
        : "Declarative ╭╮ rounded, ┏┓ thick, ╔╗ double, and ┌┐ normal Unicode frames anchored in #7D56F4 Charm Violet.",
    },
    {
      icon: Sparkles,
      pill: "TRUECOLOR",
      title: isZh ? "Charm 粉紫薄荷真彩流光" : "Charm Pink → Violet → Mint",
      desc: isZh
        ? "精准校准 #FF75B5 丝绒粉、#F25D94 玫瑰红、#7D56F4 丝绒紫与 #04B575 薄荷青，搭配盲文旋转器。"
        : "Calibrated #FF75B5 Charm Pink, #F25D94 Gum Rose, #7D56F4 Violet, and #04B575 Mint paired with Braille spinners.",
    },
    {
      icon: Keyboard,
      pill: "KEYCAP HELP",
      title: isZh ? "键鼠双模 Bubbletea 帮助条" : "Interactive Keycap Footers",
      desc: isZh
        ? "每屏底部常驻 ↑/↓ • enter • / • ? 实体键帽提示条，让终端工具无需翻手册即可上手。"
        : "Self-documenting ↑/↓ • enter • / • ? tactile keycap footers bring joyful discoverability to keyboard-first TUIs.",
    },
  ];

  const borderGoFunc =
    pgBorder === "thick"
      ? "ThickBorder()"
      : pgBorder === "double"
        ? "DoubleBorder()"
        : pgBorder === "normal"
          ? "NormalBorder()"
          : "RoundedBorder()";

  const goSnippet = `lipgloss.NewStyle().
  Border(lipgloss.${borderGoFunc}).
  BorderForeground(lipgloss.AdaptiveColor{Light: "#5A32C9", Dark: "#7D56F4"}).
  Padding(${pgPad === "compact" ? "0, 1" : pgPad === "roomy" ? "2, 3" : "1, 2"})`;

  function runQuickCommand(input: string) {
    const clean = input.trim();
    if (!clean) return;
    setCmdText(clean);
    if (clean.includes("deploy")) {
      setDeployPct((p) => (p >= 100 ? 44 : Math.min(100, p + 14)));
      setCmdOutput(
        isZh
          ? `⠋ 执行 "${clean}" → 已同步边缘节点 (Charm Violet #7D56F4 校验通过)`
          : `⠋ Executed "${clean}" → synced edge workers (Charm Violet #7D56F4 verified)`
      );
    } else if (clean.includes("adaptive") || clean.includes("theme")) {
      setPane("adaptive");
      setCmdOutput(
        isZh
          ? `✓ "${clean}" → 已切换至 AdaptiveColor 暗(#17151F)/亮(#FFFDF5)对比矩阵`
          : `✓ "${clean}" → focused AdaptiveColor Dark (#17151F) vs Warm Cream (#FFFDF5) matrix`
      );
    } else if (clean.includes("glamour")) {
      setPane("glamour");
      setCmdOutput(
        isZh
          ? `✓ "${clean}" → Glamour Markdown 预览引擎就绪`
          : `✓ "${clean}" → Glamour terminal Markdown renderer active`
      );
    } else {
      setCmdOutput(
        isZh
          ? `✓ 已解析指令 "${clean}" · 出口状态 0 · 耗时 42ms`
          : `✓ Evaluated "${clean}" · exit 0 · completed in 42ms`
      );
    }
  }

  function handleCopySnippet() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(goSnippet).catch(() => {});
    }
    setCopiedSnippet(true);
    window.setTimeout(() => setCopiedSnippet(false), 1500);
  }

  function toggleInstallPkg(pkgName: string) {
    setInstalledPkgs((prev) =>
      prev.includes(pkgName) ? prev.filter((p) => p !== pkgName) : [...prev, pkgName]
    );
  }

  return (
    <div className="chm-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1180px] space-y-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Hero Rounded Lip Gloss Studio Frame */}
        <ChmBox
          borderStyle={pgBorder}
          title={
            isZh
              ? "VelvetCLI v2.6 · Charmbracelet 丝绒终端工作室"
              : "VelvetCLI v2.6 · Glamorous Terminal Studio"
          }
          badge={<ChmSpinner active variant="braille" label={isZh ? "运行中" : "live loop"} />}
        >
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Narrative & Canonical Progress */}
              <div className="min-w-0 space-y-4 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <ChmBadgeMark />
                  <ChmPill tone="violet">LIP GLOSS · #7D56F4</ChmPill>
                  <ChmPill tone="pink">BUBBLETEA · #FF75B5</ChmPill>
                  <ChmPill tone="mint">MINT · #04B575</ChmPill>
                </div>

                <h1 className="chm-display text-[clamp(1.65rem,3.4vw,2.55rem)] leading-[1.14] font-bold tracking-[-0.02em] text-[var(--chm-ink)]">
                  {isZh
                    ? "把命令行做成一件丝绒工艺品：圆角框线、真彩渐变与触手可及的键盘韵律。"
                    : "Make the command line glamorous: rounded Unicode boxes, canonical Charm gradients, and tactile keycap flows."}
                </h1>

                <p className="text-xs leading-relaxed text-[var(--chm-ink-secondary)] sm:text-sm">
                  {isZh
                    ? "VelvetCLI 采用 Charmbracelet 现代 TUI 色板：深色终端呈现 #17151F 曜石丝绒配 #FFFDF5 暖奶油字，浅色自适应为 #FFFDF5 奶油纸终端配深梅墨色，让 Lip Gloss 框线、Bubbletea 模糊列表与 Glamour 文档在明暗终端下皆清晰舒适。"
                    : "VelvetCLI applies the canonical Charmbracelet TUI palette via Lip Gloss AdaptiveColor: #17151F Velvet Dark with #FFFDF5 Warm Cream ink and #FFFDF5 Cream Light with #1D1829 Plum ink."}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <ChmButton
                    variant="pink"
                    onClick={() => setDeployPct((p) => (p >= 100 ? 40 : Math.min(100, p + 14)))}
                  >
                    <span>{isZh ? "推进构建进度 (+14%)" : "Step Pipeline (+14%)"}</span>
                    <ChmIcon icon={ArrowRight} size="xs" />
                  </ChmButton>
                  <ChmButton variant="violet" onClick={() => setShowHelpToast((v) => !v)}>
                    <ChmIcon icon={Palette} size="xs" />
                    <span>
                      {showHelpToast
                        ? isZh
                          ? "收起 ? 键位说明"
                          : "Hide ? Keymap"
                        : isZh
                          ? "查看 ? 键位说明"
                          : "Toggle ? Keymap"}
                    </span>
                  </ChmButton>
                </div>

                <ChmGradientBar
                  value={deployPct}
                  showBlocks
                  label={
                    isZh
                      ? "velvet ship --truecolor (#FF75B5 → #7D56F4 → #04B575)"
                      : "velvet ship --truecolor (#FF75B5 → #7D56F4 → #04B575)"
                  }
                />

                {/* Live Interactive Command Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runQuickCommand(cmdText);
                  }}
                  style={{
                    borderColor: "var(--chm-border-subtle)",
                    backgroundColor: "var(--chm-bg-elevated)",
                  }}
                  className="space-y-2 rounded-[6px] border p-3"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                    <div className="min-w-0 flex-1">
                      <ChmInput
                        label={isZh ? "实时指令条 ($ velvet)" : "LIVE COMMAND BAR ($ velvet)"}
                        promptSymbol="$"
                        value={cmdText}
                        onChange={(e) => setCmdText(e.target.value)}
                        placeholder="velvet deploy --edge"
                      />
                    </div>
                    <ChmButton type="submit" size="sm" variant="mint" className="shrink-0">
                      <span>{isZh ? "执行" : "Run"}</span>
                    </ChmButton>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="text-[var(--chm-ink-muted)]">{isZh ? "快捷:" : "Quick:"}</span>
                    {[
                      "velvet deploy --edge",
                      "velvet theme --adaptive",
                      "velvet glamour README.md",
                    ].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => runQuickCommand(preset)}
                        style={{
                          borderColor: "var(--chm-border-subtle)",
                          backgroundColor: "var(--chm-bg-sunken)",
                        }}
                        className="cursor-pointer rounded-[3px] border px-2 py-0.5 text-[10.5px] font-semibold text-[var(--chm-violet-text)] hover:border-[var(--chm-pink)] hover:text-[var(--chm-pink-text)]"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                  <div className="rounded-[4px] bg-[var(--chm-bg-sunken)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--chm-mint-text)]">
                    {cmdOutput}
                  </div>
                </form>
              </div>

              {/* Right 4-Pane Interactive Bubbletea Viewport */}
              <div className="min-w-0 lg:col-span-6">
                <ChmBox
                  borderStyle={pgBorder}
                  title={isZh ? "Bubbletea 四视图交互终端" : "bubbletea · 4-pane interactive view"}
                  badge={<ChmPill tone="rose">{pane.toUpperCase()}</ChmPill>}
                  elevated
                >
                  <div className="space-y-3.5">
                    <ChmTabs
                      value={pane}
                      onChange={setPane}
                      options={[
                        { value: "deploy", label: isZh ? "部署流水线" : "Deploy" },
                        { value: "fuzzy", label: isZh ? "模糊包列表" : "Fuzzy List" },
                        { value: "adaptive", label: isZh ? "明暗色矩阵" : "AdaptiveColor" },
                        { value: "glamour", label: isZh ? "Glamour 预览" : "Glamour" },
                      ]}
                    />

                    {pane === "deploy" ? (
                      <div className="space-y-2.5 text-xs">
                        {[
                          {
                            region: "edge-tokyo-01",
                            step: "lipgloss.CompileTokens()",
                            latency: "24ms",
                            tone: "mint" as const,
                            status: "✓ LIVE",
                          },
                          {
                            region: "edge-frankfurt-02",
                            step: "bubbletea.SyncKeymap()",
                            latency: "39ms",
                            tone: "mint" as const,
                            status: "✓ LIVE",
                          },
                          {
                            region: "edge-sfo-03",
                            step: "glamour.HydrateDocs()",
                            latency: "active",
                            tone: "pink" as const,
                            status: "⠋ SYNCING",
                          },
                          {
                            region: "edge-singapore-04",
                            step: "huh.VerifyFormSchema()",
                            latency: "queue",
                            tone: "peach" as const,
                            status: "QUEUED",
                          },
                        ].map((node, idx) => (
                          <div
                            key={node.region}
                            style={{
                              borderColor:
                                idx === 2 ? "var(--chm-pink)" : "var(--chm-border-subtle)",
                              backgroundColor:
                                idx === 2 ? "var(--chm-pink-soft)" : "var(--chm-bg-sunken)",
                            }}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-[5px] border px-3 py-2"
                          >
                            <div className="min-w-0">
                              <div className="truncate font-bold text-[var(--chm-ink)]">
                                {idx === 2 ? "┃ ▸ " : ""}
                                {node.region}
                              </div>
                              <div className="truncate text-[10.5px] text-[var(--chm-ink-muted)]">
                                {node.step}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10.5px] text-[var(--chm-ink-muted)]">
                                {node.latency}
                              </span>
                              <ChmPill tone={node.tone}>{node.status}</ChmPill>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {pane === "fuzzy" ? (
                      <div className="space-y-2 text-xs">
                        <div className="divide-y divide-[var(--chm-border-subtle)] rounded-[5px] border border-[var(--chm-border-subtle)]">
                          {FUZZY_PACKAGES.map((pkg, idx) => {
                            const active = idx === selectedPkg;
                            const installed = installedPkgs.includes(pkg.name);
                            return (
                              <button
                                key={pkg.name}
                                type="button"
                                onClick={() => setSelectedPkg(idx)}
                                style={{
                                  borderLeftColor: active ? "var(--chm-pink)" : "transparent",
                                  backgroundColor: active ? "var(--chm-pink-soft)" : "transparent",
                                }}
                                className="flex w-full cursor-pointer items-center justify-between gap-2 border-l-[3px] px-2.5 py-2 text-left"
                              >
                                <div className="min-w-0">
                                  <div
                                    className={`truncate font-bold ${
                                      active
                                        ? "text-[var(--chm-pink-text)]"
                                        : "text-[var(--chm-ink)]"
                                    }`}
                                  >
                                    {active ? "┃ ▸ " : "    "}
                                    {pkg.name}
                                  </div>
                                  <div className="truncate pl-4 text-[10.5px] text-[var(--chm-ink-muted)]">
                                    {isZh ? pkg.noteZh : pkg.noteEn}
                                  </div>
                                </div>
                                <ChmPill tone={installed ? "mint" : "violet"}>
                                  {installed ? "✓ INSTALLED" : pkg.ver}
                                </ChmPill>
                              </button>
                            );
                          })}
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <span className="text-[11px] text-[var(--chm-ink-muted)]">
                            {FUZZY_PACKAGES[selectedPkg].name}
                          </span>
                          <ChmButton
                            size="sm"
                            variant="pink"
                            onClick={() => toggleInstallPkg(FUZZY_PACKAGES[selectedPkg].name)}
                          >
                            {installedPkgs.includes(FUZZY_PACKAGES[selectedPkg].name)
                              ? isZh
                                ? "卸载选中包"
                                : "Remove Package"
                              : isZh
                                ? "安装选中包"
                                : "go get Selected"}
                          </ChmButton>
                        </div>
                      </div>
                    ) : null}

                    {pane === "adaptive" ? (
                      <div className="space-y-2.5 text-xs">
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          <div
                            style={{
                              backgroundColor: "#17151f",
                              borderColor: "#7d56f4",
                              color: "#fffdf5",
                            }}
                            className="space-y-1.5 rounded-[5px] border p-3"
                          >
                            <div className="text-[10.5px] font-bold text-[#b89bff]">
                              DARK · VELVET (#17151F)
                            </div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-[#ff99c9]">Charm Pink</span>
                              <span>#FF75B5</span>
                            </div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-[#b89bff]">Charm Violet</span>
                              <span>#7D56F4</span>
                            </div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-[#56ebb1]">Charm Mint</span>
                              <span>#04B575</span>
                            </div>
                          </div>
                          <div
                            style={{
                              backgroundColor: "#fffdf5",
                              borderColor: "#5a32c9",
                              color: "#1d1829",
                            }}
                            className="space-y-1.5 rounded-[5px] border p-3"
                          >
                            <div className="text-[10.5px] font-bold text-[#5a32c9]">
                              LIGHT · CREAM (#FFFDF5)
                            </div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-[#9c1b5f]">Orchid Text</span>
                              <span>#9C1B5F</span>
                            </div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-[#4d27b5]">Violet Text</span>
                              <span>#5A32C9</span>
                            </div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-[#046041]">Mint Text</span>
                              <span>#046C49</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-[11px] text-[var(--chm-ink-muted)]">
                          {isZh
                            ? "Lip Gloss AdaptiveColor 会在终端启动时自动感知深浅背景，切换外观模式即可实时体验。"
                            : "Lip Gloss AdaptiveColor detects your terminal background automatically at launch — toggle light/dark to preview live."}
                        </p>
                      </div>
                    ) : null}

                    {pane === "glamour" ? (
                      <div className="space-y-2.5 text-xs">
                        <div className="font-bold text-[var(--chm-pink-text)]">
                          # VelvetCLI Glamour Preview
                        </div>
                        <p className="leading-relaxed text-[var(--chm-ink-secondary)]">
                          {isZh
                            ? "使用圆角引文与语义代码块，让 README 在终端中保持杂志级可读性。"
                            : "Styled Markdown headings, rounded callouts, and tinted Go fences right inside the shell."}
                        </p>
                        <pre
                          style={{
                            borderColor: "var(--chm-border-subtle)",
                            backgroundColor: "var(--chm-bg-sunken)",
                          }}
                          className="m-0 overflow-x-auto rounded-[5px] border p-3 text-[11px] leading-relaxed text-[var(--chm-ink)]"
                        >
                          {`r, _ := glamour.NewTermRenderer(
  glamour.WithAutoStyle(),
  glamour.WithWordWrap(78),
)`}
                        </pre>
                        <div
                          style={{
                            borderLeftColor: "var(--chm-mint)",
                            backgroundColor: "var(--chm-mint-soft)",
                            color: "var(--chm-mint-text)",
                          }}
                          className="rounded-r-[4px] border-l-[3px] px-3 py-1.5 text-[11px] font-semibold"
                        >
                          ╭─ NOTE: AdaptiveColor detects shell polarity automatically.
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
                className="flex flex-wrap items-center justify-between gap-2 rounded-[5px] border px-3.5 py-2.5 text-xs text-[var(--chm-violet-text)]"
              >
                <div>
                  <strong>{isZh ? "快捷键帮助 (?): " : "Keymap (?): "}</strong>
                  {isZh
                    ? "点击底部键帽可直接切换 4 个终端子视图、循环 Lip Gloss 边框形态、推进进度条或关闭本条。"
                    : "Click footer keycaps below to cycle the 4 Bubbletea panes, switch Lip Gloss borders, or step progress."}
                </div>
                <ChmKeycap tone="pink">esc</ChmKeycap>
              </div>
            ) : null}

            {/* Signature Interactive Bubbletea Help Footer */}
            <ChmHelpFooter
              items={[
                {
                  keycap: "tab",
                  label: isZh ? "切子视图" : "next pane",
                  onClick: () =>
                    setPane((p) =>
                      p === "deploy"
                        ? "fuzzy"
                        : p === "fuzzy"
                          ? "adaptive"
                          : p === "adaptive"
                            ? "glamour"
                            : "deploy"
                    ),
                },
                {
                  keycap: "b",
                  label: isZh ? "切边框" : "border",
                  onClick: () =>
                    setPgBorder((b) =>
                      b === "rounded"
                        ? "thick"
                        : b === "thick"
                          ? "double"
                          : b === "double"
                            ? "normal"
                            : "rounded"
                    ),
                },
                {
                  keycap: "enter",
                  label: isZh ? "推进构建" : "advance",
                  onClick: () => setDeployPct((p) => (p >= 100 ? 40 : Math.min(100, p + 14))),
                },
                {
                  keycap: "?",
                  label: isZh ? "帮助" : "help",
                  onClick: () => setShowHelpToast((v) => !v),
                },
              ]}
            />
          </div>
        </ChmBox>

        {/* Interactive Lip Gloss Border Style & Gradient Playground */}
        <ChmBox
          borderStyle={pgBorder}
          padding={pgPad}
          accent="pink"
          title={
            isZh
              ? "Lip Gloss 边框与真彩渐变实时实验场"
              : "Live Lip Gloss Border Style & Gradient Playground"
          }
          badge={
            <ChmButton size="sm" variant="ghost" onClick={handleCopySnippet}>
              <ChmIcon icon={copiedSnippet ? Check : Copy} size="xs" />
              <span>
                {copiedSnippet
                  ? isZh
                    ? "已复制 Go 代码"
                    : "Copied Go"
                  : isZh
                    ? "复制 Go"
                    : "Copy Go"}
              </span>
            </ChmButton>
          }
        >
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <div>
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[var(--chm-violet-text)]">
                  <ChmIcon icon={Layers} size="xs" />
                  <span>{isZh ? "切换全页 Lip Gloss 边框风格" : "Border Geometry Preset"}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "rounded", label: "╭╮ rounded" },
                      { id: "thick", label: "┏┓ thick" },
                      { id: "double", label: "╔╗ double" },
                      { id: "normal", label: "┌┐ normal" },
                    ] as const
                  ).map((item) => (
                    <ChmButton
                      key={item.id}
                      size="sm"
                      variant={pgBorder === item.id ? "pink" : "outline"}
                      onClick={() => setPgBorder(item.id)}
                    >
                      {item.label}
                    </ChmButton>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 text-xs font-bold text-[var(--chm-violet-text)]">
                  {isZh ? "真彩渐变预设" : "Truecolor Gradient Stops"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(PLAYGROUND_GRADIENTS) as PlaygroundGrad[]).map((g) => (
                    <ChmButton
                      key={g}
                      size="sm"
                      variant={pgGrad === g ? "violet" : "outline"}
                      onClick={() => setPgGrad(g)}
                    >
                      {isZh ? PLAYGROUND_GRADIENTS[g].zh : PLAYGROUND_GRADIENTS[g].en}
                    </ChmButton>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 text-xs font-bold text-[var(--chm-violet-text)]">
                  {isZh ? "盒体留白节奏" : "Padding Rhythm"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(["compact", "cozy", "roomy"] as ChmPadding[]).map((pad) => (
                    <ChmButton
                      key={pad}
                      size="sm"
                      variant={pgPad === pad ? "mint" : "outline"}
                      onClick={() => setPgPad(pad)}
                    >
                      {pad}
                    </ChmButton>
                  ))}
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-3 lg:col-span-6">
              <ChmGradientBar
                value={deployPct}
                showBlocks
                customGradient={PLAYGROUND_GRADIENTS[pgGrad].css}
                label={PLAYGROUND_GRADIENTS[pgGrad].stops}
              />
              <pre
                style={{
                  borderColor: "var(--chm-border-subtle)",
                  backgroundColor: "var(--chm-bg-sunken)",
                }}
                className="m-0 overflow-x-auto rounded-[5px] border p-3.5 text-[11px] leading-relaxed text-[var(--chm-ink)]"
              >
                {goSnippet}
              </pre>
            </div>
          </div>
        </ChmBox>

        {/* Three Glam CLI Pillars */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map((item) => (
            <ChmBox key={item.pill} borderStyle={pgBorder} elevated>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span
                  style={{
                    backgroundColor: "var(--chm-pink-soft)",
                    color: "var(--chm-pink-text)",
                    borderColor: "var(--chm-pink)",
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
