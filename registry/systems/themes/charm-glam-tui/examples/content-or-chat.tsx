import { BookOpen, Check, Copy, Send, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import {
  ChmBox,
  ChmButton,
  ChmHelpFooter,
  ChmIcon,
  ChmInput,
  ChmKeycap,
  ChmPill,
  ChmSpinner,
  ChmTabs,
  type ChmLocale,
  type ChmTone,
} from "../primitives";

type GlamourPreset = "charm-violet" | "gum-rose" | "mint-docs";

interface PromptExchange {
  id: string;
  role: "user" | "cli";
  tag?: string;
  text: { zh: string; en: string };
  code?: string;
}

const PRESET_META: Record<
  GlamourPreset,
  {
    labelZh: string;
    labelEn: string;
    boxAccent: "violet" | "rose" | "mint";
    headingVar: string;
    calloutBorder: string;
    calloutBg: string;
    calloutText: string;
    pillTone: ChmTone;
  }
> = {
  "charm-violet": {
    labelZh: "Charm Violet (#7D56F4)",
    labelEn: "Charm Violet (#7D56F4)",
    boxAccent: "violet",
    headingVar: "var(--chm-pink-text)",
    calloutBorder: "var(--chm-violet)",
    calloutBg: "var(--chm-violet-soft)",
    calloutText: "var(--chm-violet-text)",
    pillTone: "violet",
  },
  "gum-rose": {
    labelZh: "Gum Rose (#F25D94)",
    labelEn: "Gum Rose (#F25D94)",
    boxAccent: "rose",
    headingVar: "var(--chm-rose-text)",
    calloutBorder: "var(--chm-rose)",
    calloutBg: "var(--chm-rose-soft)",
    calloutText: "var(--chm-rose-text)",
    pillTone: "rose",
  },
  "mint-docs": {
    labelZh: "Charm Mint (#04B575)",
    labelEn: "Charm Mint (#04B575)",
    boxAccent: "mint",
    headingVar: "var(--chm-mint-text)",
    calloutBorder: "var(--chm-mint)",
    calloutBg: "var(--chm-mint-soft)",
    calloutText: "var(--chm-mint-text)",
    pillTone: "mint",
  },
};

const INITIAL_STREAM: PromptExchange[] = [
  {
    id: "e1",
    role: "user",
    text: {
      zh: "velvet explain adaptive-color",
      en: "velvet explain adaptive-color",
    },
  },
  {
    id: "e2",
    role: "cli",
    tag: "LIP GLOSS",
    text: {
      zh: "AdaptiveColor 会根据终端深浅背景自动切换色值：暗色终端默认采用 #17151F 丝绒底配 #7D56F4 紫、#FF75B5 粉与 #FFFDF5 奶油字；浅色终端自动映射至 #FFFDF5 暖奶油底配深梅紫与松林薄荷，无需手动改配置文件。",
      en: "AdaptiveColor pairs Light and Dark hexes declaratively: #17151F Velvet Dark uses vivid #7D56F4 / #FF75B5 / #04B575 / #FFFDF5 while #FFFDF5 Warm Cream Light maps to deep plum & emerald automatically at shell launch.",
    },
    code: `accent := lipgloss.AdaptiveColor{
  Light: "#9C1B5F", // Warm Cream Light shell
  Dark:  "#FF75B5", // Velvet Dark shell
}`,
  },
  {
    id: "e3",
    role: "user",
    text: {
      zh: "velvet border --compare",
      en: "velvet border --compare",
    },
  },
  {
    id: "e4",
    role: "cli",
    tag: "BUBBLETEA",
    text: {
      zh: "四形态边框各司其职：╭─╮ rounded 用于主视口与卡片，┏━┓ thick 强调表单焦点或警报，╔═╗ double 用于发布摘要横幅，┌─┐ normal 用于高密度表格与日志。",
      en: "Use ╭─╮ rounded for primary viewports, ┏━┓ thick for active form focus, ╔═╗ double for release banners, and ┌─┐ normal for dense build tables.",
    },
  },
];

const QUICK_PROMPTS = [
  "velvet border double",
  "velvet lipgloss layout",
  "velvet gum spin --dot",
  "velvet glamour preset",
];

const DOC_MATRIX = [
  {
    pkg: "lipgloss",
    glyph: "╭─╮ / ╔═╗",
    hex: "#7D56F4",
    roleZh: "声明式边框、留白与 AdaptiveColor 引擎",
    roleEn: "Declarative borders, padding & AdaptiveColor",
  },
  {
    pkg: "bubbletea",
    glyph: "┃ ▸ / ⠋",
    hex: "#FF75B5",
    roleZh: "Elm 架构事件循环、模糊列表与键帽底部栏",
    roleEn: "Elm event loop, fuzzy lists & keycap footers",
  },
  {
    pkg: "gum",
    glyph: "> / ✓",
    hex: "#F25D94",
    roleZh: "优雅 Shell 选择器、输入框与交互确认盒",
    roleEn: "Glamorous shell choosers, inputs & confirmations",
  },
  {
    pkg: "glamour",
    glyph: "# / ```",
    hex: "#04B575",
    roleZh: "样式表驱动的 24-bit 真彩终端 Markdown 渲染器",
    roleEn: "Stylesheet-based 24-bit terminal Markdown renderer",
  },
];

export default function CharmGlamTuiMarkdownStream({ locale = "zh" }: { locale?: ChmLocale }) {
  const isZh = locale === "zh";
  const [view, setView] = React.useState<"doc" | "stream">("doc");
  const [preset, setPreset] = React.useState<GlamourPreset>("charm-violet");
  const [messages, setMessages] = React.useState<PromptExchange[]>(INITIAL_STREAM);
  const [prompt, setPrompt] = React.useState("");
  const [copiedCode, setCopiedCode] = React.useState(false);

  const theme = PRESET_META[preset];

  const goExampleCode = `style := lipgloss.NewStyle().
  Border(lipgloss.RoundedBorder()).
  BorderForeground(lipgloss.AdaptiveColor{Light: "#5A32C9", Dark: "#7D56F4"}).
  Foreground(lipgloss.AdaptiveColor{Light: "#1D1829", Dark: "#FFFDF5"}).
  Padding(1, 2)

fmt.Println(style.Render("╭─ Glamour Truecolor Markdown ─╮"))`;

  function buildCliReply(command: string): PromptExchange {
    const lower = command.toLowerCase();
    if (lower.includes("border")) {
      return {
        id: `c-${Date.now() + 1}`,
        role: "cli",
        tag: "LIP GLOSS",
        text: {
          zh: `✓ 已生成 "${command}" 边框配置：推荐在主卡片使用 RoundedBorder()，在重要发布横幅使用 DoubleBorder() (╔══╗)。`,
          en: `✓ Generated border config for "${command}": use RoundedBorder() for viewports and DoubleBorder() (╔══╗) for release banners.`,
        },
        code: `lipgloss.NewStyle().Border(lipgloss.DoubleBorder()).BorderForeground(lipgloss.Color("#7D56F4"))`,
      };
    }
    if (lower.includes("layout") || lower.includes("lipgloss")) {
      return {
        id: `c-${Date.now() + 1}`,
        role: "cli",
        tag: "LAYOUT",
        text: {
          zh: `✓ "${command}" 已生成双栏布局：使用 lipgloss.JoinHorizontal(lipgloss.Top, leftPane, rightPane) 拼接模糊列表与详情面板。`,
          en: `✓ "${command}" generated a split viewport using lipgloss.JoinHorizontal(lipgloss.Top, listPane, detailPane).`,
        },
        code: `view := lipgloss.JoinHorizontal(lipgloss.Top, leftBox, rightBox)`,
      };
    }
    if (lower.includes("gum") || lower.includes("spin")) {
      return {
        id: `c-${Date.now() + 1}`,
        role: "cli",
        tag: "GUM CLI",
        text: {
          zh: `⠋ 已响应 "${command}"：采用 Gum Rose (#F25D94) 与 Charm Mint (#04B575) 渲染终端交互旋转器，并自动遵循 prefers-reduced-motion。`,
          en: `⠋ Responded to "${command}": styled with Gum Rose (#F25D94) and Charm Mint (#04B575), honoring prefers-reduced-motion.`,
        },
        code: `gum spin --spinner dot --title "Deploying VelvetCLI..." -- sleep 2`,
      };
    }
    return {
      id: `c-${Date.now() + 1}`,
      role: "cli",
      tag: "GLAMOUR",
      text: {
        zh: `✓ 已解析指令 "${command}"：当前 Glamour 样式表为 ${theme.labelZh}，渐变条锁定 #FF75B5 → #7D56F4 → #04B575。`,
        en: `✓ Evaluated "${command}": active Glamour preset is ${theme.labelEn} with canonical #FF75B5 → #7D56F4 → #04B575 bar.`,
      },
    };
  }

  function submitCommand(raw: string) {
    const cleaned = raw.trim();
    if (!cleaned) return;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: { zh: cleaned, en: cleaned } },
      buildCliReply(cleaned),
    ]);
    setPrompt("");
    setView("stream");
  }

  function handleAsk(e: React.FormEvent) {
    e.preventDefault();
    submitCommand(prompt);
  }

  function handleCopyCode() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(goExampleCode).catch(() => {});
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1500);
  }

  return (
    <div className="chm-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1140px] px-4 py-6 sm:px-8 sm:py-8">
        <ChmBox
          borderStyle="rounded"
          accent={theme.boxAccent}
          title={
            isZh
              ? "Glamour 终端 Markdown 阅读器与 Charm CLI 问答流"
              : "Glamour Terminal Markdown Reader & Charm CLI Prompt Stream"
          }
          badge={<ChmSpinner active variant="dot" label={preset} />}
        >
          <div className="space-y-4">
            {/* View Tabs + Glamour Theme Preset Switcher */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <ChmTabs
                value={view}
                onChange={setView}
                options={[
                  { value: "doc", label: isZh ? "Glamour 文档视图" : "Glamour Markdown" },
                  {
                    value: "stream",
                    label: isZh
                      ? `交互问答流 (${messages.length})`
                      : `Prompt Stream (${messages.length})`,
                  },
                ]}
              />
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-[var(--chm-ink-muted)]">
                  {isZh ? "文档主题:" : "Glamour Preset:"}
                </span>
                {(Object.keys(PRESET_META) as GlamourPreset[]).map((key) => (
                  <ChmButton
                    key={key}
                    size="sm"
                    variant={preset === key ? "pink" : "outline"}
                    onClick={() => setPreset(key)}
                  >
                    {key === "charm-violet" ? "Violet" : key === "gum-rose" ? "Rose" : "Mint"}
                  </ChmButton>
                ))}
              </div>
            </div>

            {view === "doc" ? (
              <div className="space-y-5 text-xs leading-relaxed sm:text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <ChmPill tone={theme.pillTone}>
                    <ChmIcon icon={BookOpen} size="xs" />
                    <span>CHARM-HANDBOOK.md</span>
                  </ChmPill>
                  <ChmPill tone="mint">24-BIT TRUECOLOR</ChmPill>
                  <ChmPill tone="pink">ADAPTIVE SHELL</ChmPill>
                </div>

                {/* H1 */}
                <div className="space-y-2">
                  <h1
                    style={{ color: theme.headingVar }}
                    className="chm-display text-xl font-bold tracking-[-0.02em] sm:text-2xl"
                  >
                    {isZh
                      ? "# 为什么 2020s 现代终端开始拥有杂志级排版？"
                      : "# Why 2020s Terminal Tools Feel Like Crafted Instruments"}
                  </h1>
                  <p className="text-[var(--chm-ink-secondary)]">
                    {isZh
                      ? "借助 Glamour 样式表与 Lip Gloss 盒模型，命令行文档不再是单调的白字黑底。圆角 Unicode 边界（╭──╮）、明确的语法着色块、高对比度键帽与 AdaptiveColor 自动配色，让技术手册直接在 Shell 里焕发生命力。"
                      : "With Glamour stylesheets and Lip Gloss box primitives, terminal documentation escapes flat monochrome dumps. Rounded Unicode callouts (╭──╮), syntax-colored Go fences, tactile keycaps, and AdaptiveColor themes make manuals joyful right inside the shell."}
                  </p>
                </div>

                {/* Rounded Unicode Blockquote Callout */}
                <div
                  style={{
                    borderColor: theme.calloutBorder,
                    backgroundColor: theme.calloutBg,
                    color: theme.calloutText,
                  }}
                  className="rounded-[6px] border border-l-[4px] px-4 py-3 text-xs"
                >
                  <div className="mb-1 flex items-center gap-1.5 font-bold">
                    <ChmIcon icon={Sparkles} size="xs" />
                    <span>
                      {isZh
                        ? "╭─ GLAMOUR 引文提示 · 终端配色哲学 ─╮"
                        : "╭─ GLAMOUR CALLOUT · TERMINAL PALETTE CRAFT ─╮"}
                    </span>
                  </div>
                  <p className="leading-relaxed">
                    {isZh
                      ? "在暗色丝绒终端（#17151F）上大胆使用 #7D56F4 丝绒紫与 #FF75B5 丝绒粉作为视觉锚点；切到浅色奶油终端（#FFFDF5）时，通过 Lip Gloss AdaptiveColor 自动切换至深梅红与深紫墨色，保持明快锐利的阅读层次。"
                      : "Anchor Velvet Dark (#17151F) terminals with vivid #7D56F4 Violet and #FF75B5 Pink; on Warm Cream Light (#FFFDF5) shells, Lip Gloss AdaptiveColor shifts cleanly into rich plum & deep violet inks for crisp reading clarity."}
                  </p>
                </div>

                {/* Syntax-Colored Fenced Code Block */}
                <div
                  style={{
                    borderColor: "var(--chm-border-subtle)",
                    backgroundColor: "var(--chm-bg-sunken)",
                  }}
                  className="overflow-hidden rounded-[6px] border"
                >
                  <div
                    style={{
                      borderColor: "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-chrome)",
                    }}
                    className="flex items-center justify-between border-b px-3.5 py-2 text-[11px]"
                  >
                    <span className="inline-flex items-center gap-1.5 font-bold text-[var(--chm-violet-text)]">
                      <ChmIcon icon={Terminal} size="xs" />
                      <span>go · lipgloss-frame.go</span>
                    </span>
                    <ChmButton size="sm" variant="ghost" onClick={handleCopyCode}>
                      <ChmIcon icon={copiedCode ? Check : Copy} size="xs" />
                      <span>
                        {copiedCode ? (isZh ? "已复制" : "Copied") : isZh ? "复制代码" : "Copy"}
                      </span>
                    </ChmButton>
                  </div>
                  <div className="overflow-x-auto p-3.5 text-xs leading-relaxed">
                    <pre className="m-0 font-mono">
                      <code>
                        <span className="text-[var(--chm-pink-text)]">style</span>{" "}
                        <span className="text-[var(--chm-ink-muted)]">:=</span>{" "}
                        <span className="text-[var(--chm-violet-text)]">lipgloss</span>.
                        <span className="text-[var(--chm-mint-text)]">NewStyle</span>().{"\n"}
                        {"  "}
                        <span className="text-[var(--chm-mint-text)]">Border</span>(
                        <span className="text-[var(--chm-violet-text)]">lipgloss</span>.
                        <span className="text-[var(--chm-ink)]">RoundedBorder</span>()).{"\n"}
                        {"  "}
                        <span className="text-[var(--chm-mint-text)]">BorderForeground</span>(
                        <span className="text-[var(--chm-violet-text)]">lipgloss</span>.
                        <span className="text-[var(--chm-ink)]">AdaptiveColor</span>
                        {"{"}
                        <span className="text-[var(--chm-peach-text)]">Light</span>:{" "}
                        <span className="text-[var(--chm-pink-text)]">&quot;#5A32C9&quot;</span>,{" "}
                        <span className="text-[var(--chm-peach-text)]">Dark</span>:{" "}
                        <span className="text-[var(--chm-pink-text)]">&quot;#7D56F4&quot;</span>
                        {"}"}).{"\n"}
                        {"  "}
                        <span className="text-[var(--chm-mint-text)]">Foreground</span>(
                        <span className="text-[var(--chm-violet-text)]">lipgloss</span>.
                        <span className="text-[var(--chm-ink)]">AdaptiveColor</span>
                        {"{"}
                        <span className="text-[var(--chm-peach-text)]">Light</span>:{" "}
                        <span className="text-[var(--chm-pink-text)]">&quot;#1D1829&quot;</span>,{" "}
                        <span className="text-[var(--chm-peach-text)]">Dark</span>:{" "}
                        <span className="text-[var(--chm-pink-text)]">&quot;#FFFDF5&quot;</span>
                        {"}"}).{"\n"}
                        {"  "}
                        <span className="text-[var(--chm-mint-text)]">Padding</span>(
                        <span className="text-[var(--chm-peach-text)]">1</span>,{" "}
                        <span className="text-[var(--chm-peach-text)]">2</span>)
                      </code>
                    </pre>
                  </div>
                </div>

                {/* Markdown Ecosystem Reference Table */}
                <div className="space-y-2">
                  <h2 className="chm-display text-base font-bold text-[var(--chm-ink)]">
                    {isZh ? "## Charm 生态组件速查表" : "## Charm Ecosystem Reference Table"}
                  </h2>
                  <div
                    style={{ borderColor: "var(--chm-border-subtle)" }}
                    className="overflow-x-auto rounded-[5px] border"
                  >
                    <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                      <thead>
                        <tr
                          style={{
                            borderColor: "var(--chm-border-subtle)",
                            backgroundColor: "var(--chm-bg-sunken)",
                          }}
                          className="border-b text-[var(--chm-violet-text)]"
                        >
                          <th className="px-3 py-2">MODULE</th>
                          <th className="px-3 py-2">GLYPH</th>
                          <th className="px-3 py-2">CANONICAL HEX</th>
                          <th className="px-3 py-2">{isZh ? "职责" : "ROLE"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {DOC_MATRIX.map((row) => (
                          <tr
                            key={row.pkg}
                            style={{ borderColor: "var(--chm-border-subtle)" }}
                            className="border-b last:border-b-0"
                          >
                            <td className="px-3 py-2 font-bold text-[var(--chm-pink-text)]">
                              {row.pkg}
                            </td>
                            <td className="px-3 py-2 font-mono text-[var(--chm-violet-text)]">
                              {row.glyph}
                            </td>
                            <td className="px-3 py-2 font-bold text-[var(--chm-mint-text)]">
                              {row.hex}
                            </td>
                            <td className="px-3 py-2 text-[var(--chm-ink-secondary)]">
                              {isZh ? row.roleZh : row.roleEn}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      borderColor:
                        msg.role === "user" ? "var(--chm-pink)" : "var(--chm-border-subtle)",
                      backgroundColor:
                        msg.role === "user" ? "var(--chm-pink-soft)" : "var(--chm-bg-elevated)",
                    }}
                    className="space-y-2 rounded-[6px] border p-3.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                      <ChmPill tone={msg.role === "user" ? "pink" : "mint"}>
                        {msg.role === "user" ? "$ USER PROMPT" : "╭V╮ VELVET CLI"}
                      </ChmPill>
                      {msg.tag ? <ChmPill tone="violet">{msg.tag}</ChmPill> : null}
                    </div>
                    <p className="leading-relaxed text-[var(--chm-ink)]">
                      {isZh ? msg.text.zh : msg.text.en}
                    </p>
                    {msg.code ? (
                      <pre
                        style={{
                          borderColor: "var(--chm-border-subtle)",
                          backgroundColor: "var(--chm-bg-sunken)",
                        }}
                        className="m-0 overflow-x-auto rounded-[4px] border p-2.5 text-[11px] leading-relaxed text-[var(--chm-mint-text)]"
                      >
                        {msg.code}
                      </pre>
                    ) : null}
                  </div>
                ))}
              </div>
            )}

            {/* Quick Prompt Suggestions & Live CLI Form */}
            <form
              onSubmit={handleAsk}
              style={{ borderColor: "var(--chm-border-subtle)" }}
              className="space-y-3 border-t pt-4"
            >
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="font-bold text-[var(--chm-ink-muted)]">
                  {isZh ? "快捷指令:" : "Try:"}
                </span>
                {QUICK_PROMPTS.map((qp) => (
                  <button
                    key={qp}
                    type="button"
                    onClick={() => submitCommand(qp)}
                    style={{
                      borderColor: "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-elevated)",
                    }}
                    className="cursor-pointer rounded-[4px] border px-2 py-0.5 font-semibold text-[var(--chm-violet-text)] hover:border-[var(--chm-pink)] hover:text-[var(--chm-pink-text)]"
                  >
                    {qp}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
                <div className="min-w-0 flex-1">
                  <ChmInput
                    label={isZh ? "向 VelvetCLI 终端流发送命令" : "DISPATCH INTERACTIVE CLI PROMPT"}
                    promptSymbol="$"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={
                      isZh
                        ? "输入 velvet lipgloss layout、velvet border double 或自定义指令..."
                        : "Type velvet lipgloss layout, velvet border double, or any prompt..."
                    }
                  />
                </div>
                <ChmButton type="submit" variant="pink" className="shrink-0">
                  <ChmIcon icon={Send} size="xs" />
                  <span>{isZh ? "执行并追加" : "Run & Append"}</span>
                </ChmButton>
              </div>
            </form>

            <ChmHelpFooter
              items={[
                {
                  keycap: "tab",
                  label: isZh ? "切文档/问答流" : "toggle doc/stream",
                  onClick: () => setView((v) => (v === "doc" ? "stream" : "doc")),
                },
                {
                  keycap: "p",
                  label: isZh ? "切 Glamour 主题" : "cycle preset",
                  onClick: () =>
                    setPreset((p) =>
                      p === "charm-violet"
                        ? "gum-rose"
                        : p === "gum-rose"
                          ? "mint-docs"
                          : "charm-violet"
                    ),
                },
                {
                  keycap: "enter",
                  label: isZh ? "发送命令" : "dispatch",
                },
                {
                  keycap: "?",
                  label: isZh ? "语法高亮已启用" : "truecolor on",
                },
              ]}
            />
            <div className="flex items-center justify-end gap-1.5 text-[10.5px] text-[var(--chm-ink-muted)]">
              <span>{isZh ? "快捷聚焦:" : "Quick focus:"}</span>
              <ChmKeycap tone="mint">/</ChmKeycap>
              <ChmKeycap tone="violet">tab</ChmKeycap>
            </div>
          </div>
        </ChmBox>
      </div>
    </div>
  );
}
