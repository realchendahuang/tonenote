import { BookOpen, Send } from "lucide-react";
import * as React from "react";
import {
  ChmBox,
  ChmButton,
  ChmHelpFooter,
  ChmIcon,
  ChmInput,
  ChmPill,
  ChmSpinner,
  ChmTabs,
  type ChmLocale,
} from "../primitives";

interface PromptExchange {
  id: string;
  role: "user" | "cli";
  text: { zh: string; en: string };
}

const INITIAL_STREAM: PromptExchange[] = [
  {
    id: "e1",
    role: "user",
    text: {
      zh: "velvet explain lipgloss-borders",
      en: "velvet explain lipgloss-borders",
    },
  },
  {
    id: "e2",
    role: "cli",
    text: {
      zh: "Lipgloss 圆角边框（╭─╮ / ╰─╯）在 1.5px 电子紫轮廓下柔和收束终端块体，与 AdaptiveColor 双极色阶配合，使亮暗终端均维持 >= 6.3:1 可读对比度。",
      en: "Lipgloss rounded frames (╭─╮ / ╰─╯) frame terminal blocks softly in violet while AdaptiveColor palettes preserve >= 6.3:1 contrast across both dark and light shells.",
    },
  },
];

export default function CharmGlamTuiMarkdownStream({ locale = "zh" }: { locale?: ChmLocale }) {
  const isZh = locale === "zh";
  const [view, setView] = React.useState<"doc" | "stream">("doc");
  const [messages, setMessages] = React.useState<PromptExchange[]>(INITIAL_STREAM);
  const [prompt, setPrompt] = React.useState("");

  function handleAsk(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = prompt.trim();
    if (!cleaned) return;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: { zh: cleaned, en: cleaned } },
      {
        id: `c-${Date.now() + 1}`,
        role: "cli",
        text: {
          zh: `✓ 已解析指令 "${cleaned}"：已应用圆角 Unicode 盒与 orchid→mint 渐变配色。`,
          en: `✓ Evaluated "${cleaned}": applied rounded Unicode frame & orchid→mint gradient tokens.`,
        },
      },
    ]);
    setPrompt("");
    setView("stream");
  }

  return (
    <div className="chm-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1120px] px-4 py-6 sm:px-8 sm:py-8">
        <ChmBox
          borderStyle="rounded"
          title={
            isZh ? "Glamour 终端文档与交互指令流" : "Glamour Terminal Markdown & Prompt Stream"
          }
          badge={<ChmSpinner active label="glamour-md" />}
        >
          <div className="space-y-4">
            <ChmTabs
              value={view}
              onChange={setView}
              options={[
                { value: "doc", label: isZh ? "Markdown 渲染视图" : "Markdown View" },
                { value: "stream", label: isZh ? "交互指令问答流" : "Prompt Stream" },
              ]}
            />

            {view === "doc" ? (
              <div className="space-y-4 text-xs leading-relaxed sm:text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <ChmPill tone="orchid">
                    <ChmIcon icon={BookOpen} size="xs" />
                    <span>README.md</span>
                  </ChmPill>
                  <ChmPill tone="mint">TRUECOLOR RENDER</ChmPill>
                </div>

                <h1 className="chm-display text-lg font-bold text-[var(--chm-ink)]">
                  {isZh
                    ? "# 为什么现代 CLI 更像一件工艺品？"
                    : "# Why Modern CLIs Feel Like Crafted Instruments"}
                </h1>

                <p className="text-[var(--chm-ink-secondary)]">
                  {isZh
                    ? "当终端拥有 24 位真彩、优雅留白、圆角 Unicode 框线与即时快捷键提示条，开发者不再需要死记晦涩参数——界面本身就是交互说明书。"
                    : "With 24-bit truecolor, generous padding, rounded Unicode boxes, and self-documenting keycap footers, developers no longer memorize opaque flags — the TUI teaches itself."}
                </p>

                {/* Syntax-Tinted Code Fence */}
                <div
                  style={{
                    borderColor: "var(--chm-border-subtle)",
                    backgroundColor: "var(--chm-bg-sunken)",
                  }}
                  className="overflow-x-auto rounded-[6px] border p-3.5 text-xs"
                >
                  <div className="mb-1.5 text-[10.5px] font-bold text-[var(--chm-violet-text)]">
                    go · lipgloss-style.go
                  </div>
                  <pre className="m-0 leading-relaxed text-[var(--chm-ink)]">
                    {`frame := lipgloss.NewStyle().
  Border(lipgloss.RoundedBorder()).
  BorderForeground(lipgloss.AdaptiveColor{Light: "#805AD5", Dark: "#8B68D6"}).
  Padding(1, 2)`}
                  </pre>
                </div>

                <div
                  style={{
                    borderLeftColor: "var(--chm-mint)",
                    backgroundColor: "var(--chm-mint-soft)",
                    color: "var(--chm-mint-text)",
                  }}
                  className="rounded-r-[5px] border-l-[3px] px-3.5 py-2.5 text-xs font-medium"
                >
                  {isZh
                    ? "提示：切换至「交互指令问答流」或在下方直接输入指令，体验终端实时回显。"
                    : "Tip: Switch to Prompt Stream or type any command below to append live terminal output."}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      borderColor:
                        msg.role === "user" ? "var(--chm-orchid)" : "var(--chm-border-subtle)",
                      backgroundColor:
                        msg.role === "user" ? "var(--chm-orchid-soft)" : "var(--chm-bg-elevated)",
                    }}
                    className="rounded-[6px] border p-3 text-xs"
                  >
                    <div className="mb-1 flex items-center gap-2 font-bold">
                      <ChmPill tone={msg.role === "user" ? "orchid" : "mint"}>
                        {msg.role === "user" ? "$ USER" : "╭V╮ VELVET"}
                      </ChmPill>
                    </div>
                    <p className="leading-relaxed text-[var(--chm-ink)]">
                      {isZh ? msg.text.zh : msg.text.en}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Live Prompt Input */}
            <form
              onSubmit={handleAsk}
              style={{ borderColor: "var(--chm-border-subtle)" }}
              className="flex flex-col gap-2.5 border-t pt-4 sm:flex-row sm:items-end"
            >
              <div className="min-w-0 flex-1">
                <ChmInput
                  label={isZh ? "向 VelvetCLI 发送终端指令" : "SEND TERMINAL PROMPT"}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={
                    isZh
                      ? "输入 velvet status 或自定义问题..."
                      : "Try velvet status or ask a question..."
                  }
                />
              </div>
              <ChmButton type="submit" variant="orchid" className="shrink-0">
                <ChmIcon icon={Send} size="xs" />
                <span>{isZh ? "执行" : "Run"}</span>
              </ChmButton>
            </form>

            <ChmHelpFooter
              items={[
                {
                  keycap: "tab",
                  label: isZh ? "切换文档/流" : "toggle view",
                  onClick: () => setView((v) => (v === "doc" ? "stream" : "doc")),
                },
                {
                  keycap: "enter",
                  label: isZh ? "发送指令" : "execute",
                },
                {
                  keycap: "g",
                  label: isZh ? "回到顶部" : "top",
                },
              ]}
            />
          </div>
        </ChmBox>
      </div>
    </div>
  );
}
