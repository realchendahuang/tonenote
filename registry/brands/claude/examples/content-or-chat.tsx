import * as React from "react";
import { Check, Copy, RotateCcw, Share2, ThumbsDown, ThumbsUp } from "lucide-react";
import {
  ClaudeButton,
  ClaudeComposerShell,
  ClaudeSegmentedPill,
  ClaudeThinkingAccordion,
  WarmRayMark,
} from "../primitives";

type Locale = "zh" | "en";

interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  content: string;
  thinkingSteps?: string[];
  thinkingSeconds?: number;
  codeBlock?: { filename: string; code: string };
  citations?: string[];
}

const COPY: Record<
  Locale,
  {
    threadTitle: string;
    voiceOptions: Array<{ value: "serif" | "sans"; label: string }>;
    newChat: string;
    share: string;
    emptyTitle: string;
    emptySubtitle: string;
    starters: string[];
    thoughtTitle: string;
    sourcesLabel: string;
    copy: string;
    copied: string;
    placeholder: string;
    effortLabel: string;
    thinkingLabel: string;
    disclaimer: string;
    initialTurns: ChatTurn[];
    replyThinking: string[];
    replyBody: string;
  }
> = {
  en: {
    threadTitle: "Typography and surface discipline",
    voiceOptions: [
      { value: "serif", label: "Serif" },
      { value: "sans", label: "Sans" },
    ],
    newChat: "New chat",
    share: "Share",
    emptyTitle: "What are you working on today?",
    emptySubtitle:
      "Start with a question, paste a code snippet, or pick a review prompt below.",
    starters: [
      "Compare tonal surface stepping vs drop shadows in dark mode",
      "Audit our error messages for calm, actionable UX copy",
      "Map warm neutral gray steps for an editorial dashboard",
    ],
    thoughtTitle: "Thought process",
    sourcesLabel: "Sources",
    copy: "Copy",
    copied: "Copied",
    placeholder: "Reply to Solstice...",
    effortLabel: "High",
    thinkingLabel: "Extended thinking",
    disclaimer: "Solstice can make mistakes. Verify critical architectural and contrast values.",
    initialTurns: [
      {
        id: "t1",
        role: "user",
        content:
          "Why do most AI-generated dashboards look templated even after switching them to dark mode?",
      },
      {
        id: "t2",
        role: "assistant",
        thinkingSeconds: 2.1,
        thinkingSteps: [
          "Comparing cool Tailwind slate defaults against warm yellow-taupe charcoal surfaces.",
          "Reviewing heading weight discipline (500/400 serif vs shouting 700 across every card).",
          "Checking common decorative tells such as multi-stop gradients and uppercase monospace eyebrows.",
        ],
        content:
          "Three habits immediately give away generic output: uncalibrated cold slate grays, uniform heavy headings across every card, and decorative shadows doing the job that subtle tonal surface steps should handle. Replacing pure white and slate-900 with warm parchment (#faf9f5) or espresso charcoal (#141413) lets the content breathe without visual fatigue.",
        codeBlock: {
          filename: "surface-steps.css",
          code: `/* Tonal stepping replaces heavy drop shadows */
.editorial-card {
  background: var(--claude-bg-card);     /* #f5f4ed light, #1f1e1d dark */
  border: 1px solid var(--claude-border);
  box-shadow: none;
}`,
        },
        citations: ["tokens.css", "DESIGN.md"],
      },
    ],
    replyThinking: [
      "Keeping prose line measure within 64ch for comfortable scanning.",
      "Using WCAG-verified clay (#c6613f) strictly on the active send action.",
    ],
    replyBody:
      "Cap long-form prose at 60ch to 66ch, step cards gently from your base canvas rather than floating every block with shadows, and write buttons in plain active verbs so every action matches the outcome.",
  },
  zh: {
    threadTitle: "排版秩序与表面阶梯",
    voiceOptions: [
      { value: "serif", label: "衬线" },
      { value: "sans", label: "无衬线" },
    ],
    newChat: "新对话",
    share: "分享",
    emptyTitle: "今天想一起推进什么？",
    emptySubtitle: "直接提出问题、粘贴一段代码，或从下方选择一个审查话题开始。",
    starters: [
      "对比暗黑模式下暖灰阶梯与重阴影的层级差异",
      "按克制直白的 UX 文案标准，审查我们的报错提示",
      "为刊物型数据工作台规划暖中性灰阶与行宽规范",
    ],
    thoughtTitle: "思考过程",
    sourcesLabel: "参考来源",
    copy: "复制",
    copied: "已复制",
    placeholder: "回复 Solstice...",
    effortLabel: "高推理",
    thinkingLabel: "深度思考",
    disclaimer: "Solstice 可能会出错，请核验关键架构决策与对比度数值。",
    initialTurns: [
      {
        id: "t1",
        role: "user",
        content: "为什么很多 AI 生成的后台界面，即使切到暗黑模式依然显得廉价？",
      },
      {
        id: "t2",
        role: "assistant",
        thinkingSeconds: 2.1,
        thinkingSteps: [
          "对比 Tailwind 默认冷灰 slate 与暖黄灰炭黑表面阶梯。",
          "核对标题字重纪律（500/400 衬线 vs 每张卡片都堆 700 粗体）。",
          "排查多色柔和渐变卡片、全大写等宽眉标等典型模板破绽。",
        ],
        content:
          "三个习惯会瞬间暴露模板感：未经校准的冷蓝灰底色、每张卡片千篇一律的 700 粗体标题，以及用厚重阴影去硬撑本该由表面明暗阶梯完成的层级。把刺眼纯白和冷 slate-900 换成暖纸色（#faf9f5）或深炭灰（#141413），内容本身就能沉稳呼吸，久看也不累眼。",
        codeBlock: {
          filename: "surface-steps.css",
          code: `/* Tonal stepping replaces heavy drop shadows */
.editorial-card {
  background: var(--claude-bg-card);     /* #f5f4ed light, #1f1e1d dark */
  border: 1px solid var(--claude-border);
  box-shadow: none;
}`,
        },
        citations: ["tokens.css", "DESIGN.md"],
      },
    ],
    replyThinking: [
      "将正文行宽收束在 64ch 内，保证中英文混排扫读舒适。",
      "仅在激活态发送按钮上使用通过 AA 校验的陶土色（#c6613f）。",
    ],
    replyBody:
      "建议先把长文阅读栏控制在 60ch–66ch，用轻柔的暖石色阶与 1px 细边代替大面积投影，同时让每个按钮文案采用具体动词，与操作结果保持一致。",
  },
};

export function ClaudeChatExample({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale];
  const [turns, setTurns] = React.useState<ChatTurn[]>(t.initialTurns);
  const [draft, setDraft] = React.useState("");
  const [thinkingEnabled, setThinkingEnabled] = React.useState(true);
  const [voice, setVoice] = React.useState<"serif" | "sans">("serif");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  React.useEffect(() => {
    setTurns(COPY[locale].initialTurns);
  }, [locale]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1400);
  };

  const submitPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userTurn: ChatTurn = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    const replyTurn: ChatTurn = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      thinkingSeconds: thinkingEnabled ? 1.5 : undefined,
      thinkingSteps: thinkingEnabled ? t.replyThinking : undefined,
      content: t.replyBody,
    };
    setTurns((prev) => [...prev, userTurn, replyTurn]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--claude-bg)",
        color: "var(--claude-ink)",
        fontFamily: "var(--claude-font-sans)",
      }}
      className="flex min-h-[660px] flex-1 flex-col justify-between"
    >
      {/* Calm Minimal Thread Bar */}
      <header
        style={{ borderColor: "var(--claude-border)" }}
        className="flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-3 sm:px-6"
      >
        <div className="flex min-w-0 items-center gap-2 text-[13px]">
          <span style={{ color: "var(--claude-clay)" }} className="shrink-0">
            <WarmRayMark className="h-4 w-4" />
          </span>
          <span className="truncate font-medium">{t.threadTitle}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ClaudeSegmentedPill value={voice} onChange={setVoice} options={t.voiceOptions} />
          <ClaudeButton
            variant="ghost"
            size="sm"
            onClick={() => setTurns([])}
            title={t.newChat}
          >
            {t.newChat}
          </ClaudeButton>
          <ClaudeButton variant="outline" size="sm">
            <Share2 className="h-3.5 w-3.5" strokeWidth={1.65} />
            <span>{t.share}</span>
          </ClaudeButton>
        </div>
      </header>

      {/* Centered Editorial Reading Stream (64ch max measure) */}
      <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-[64ch] space-y-7">
          {turns.length === 0 ? (
            <div className="py-12 text-center">
              <div
                style={{ color: "var(--claude-clay)" }}
                className="mx-auto mb-4 flex justify-center"
              >
                <WarmRayMark className="h-7 w-7" />
              </div>
              <h2
                style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}
                className="text-3xl"
              >
                {t.emptyTitle}
              </h2>
              <p
                style={{ color: "var(--claude-ink-muted)" }}
                className="mx-auto mt-2 max-w-[42ch] text-sm leading-relaxed"
              >
                {t.emptySubtitle}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {t.starters.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => submitPrompt(item)}
                    style={{
                      backgroundColor: "var(--claude-bg-card)",
                      borderColor: "var(--claude-border)",
                      color: "var(--claude-ink-secondary)",
                    }}
                    className="claude-spring-press rounded-[10px] border px-3.5 py-2 text-left text-xs transition-colors hover:border-[var(--claude-border-strong)] hover:text-[var(--claude-ink)]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            turns.map((turn) =>
              turn.role === "user" ? (
                <div key={turn.id} className="flex justify-end">
                  <div
                    style={{
                      backgroundColor: "var(--claude-bg-subtle)",
                      borderColor: "var(--claude-border)",
                    }}
                    className="max-w-[85%] rounded-[14px] border px-4 py-3 text-[15px] leading-[1.65]"
                  >
                    {turn.content}
                  </div>
                </div>
              ) : (
                <article key={turn.id} className="space-y-3.5">
                  {turn.thinkingSteps ? (
                    <ClaudeThinkingAccordion
                      title={t.thoughtTitle}
                      durationSeconds={turn.thinkingSeconds ?? 2.0}
                      steps={turn.thinkingSteps}
                    />
                  ) : null}

                  <p
                    style={{
                      fontFamily:
                        voice === "serif"
                          ? "var(--claude-font-serif)"
                          : "var(--claude-font-sans)",
                      fontWeight: 400,
                    }}
                    className={
                      voice === "serif"
                        ? "text-[17px] leading-[1.78]"
                        : "text-[15.5px] leading-[1.72]"
                    }
                  >
                    {turn.content}
                  </p>

                  {turn.codeBlock ? (
                    <div
                      style={{
                        backgroundColor: "var(--claude-code-bg)",
                        borderColor: "var(--claude-border)",
                      }}
                      className="overflow-hidden rounded-[12px] border"
                    >
                      <div
                        style={{
                          borderColor: "var(--claude-border)",
                          color: "var(--claude-ink-muted)",
                        }}
                        className="flex items-center justify-between border-b px-3.5 py-2 text-xs"
                      >
                        <span style={{ fontFamily: "var(--claude-font-mono)" }}>
                          {turn.codeBlock.filename}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(turn.id, turn.codeBlock!.code)}
                          className="inline-flex items-center gap-1 hover:text-[var(--claude-ink)]"
                        >
                          {copiedId === turn.id ? (
                            <Check className="h-3 w-3 text-[var(--claude-mineral)]" strokeWidth={1.65} />
                          ) : (
                            <Copy className="h-3 w-3" strokeWidth={1.65} />
                          )}
                          <span>{copiedId === turn.id ? t.copied : t.copy}</span>
                        </button>
                      </div>
                      <pre
                        style={{ fontFamily: "var(--claude-font-mono)" }}
                        className="overflow-x-auto p-4 text-xs leading-relaxed"
                      >
                        {turn.codeBlock.code}
                      </pre>
                    </div>
                  ) : null}

                  {turn.citations?.length ? (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span style={{ color: "var(--claude-ink-faint)" }} className="text-xs">
                        {t.sourcesLabel}
                      </span>
                      {turn.citations.map((src) => (
                        <span
                          key={src}
                          style={{
                            backgroundColor: "var(--claude-bg-card)",
                            borderColor: "var(--claude-border)",
                            color: "var(--claude-ink-muted)",
                          }}
                          className="rounded-full border px-2.5 py-0.5 text-[11px]"
                        >
                          {src}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <div
                    style={{ color: "var(--claude-ink-faint)" }}
                    className="flex items-center gap-1 pt-0.5"
                  >
                    <button
                      type="button"
                      aria-label={t.copy}
                      onClick={() => handleCopy(`${turn.id}-msg`, turn.content)}
                      className="rounded-[6px] p-1.5 transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)]"
                    >
                      {copiedId === `${turn.id}-msg` ? (
                        <Check className="h-3.5 w-3.5 text-[var(--claude-mineral)]" strokeWidth={1.65} />
                      ) : (
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.65} />
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label="Helpful"
                      className="rounded-[6px] p-1.5 transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)]"
                    >
                      <ThumbsUp className="h-3.5 w-3.5" strokeWidth={1.65} />
                    </button>
                    <button
                      type="button"
                      aria-label="Not helpful"
                      className="rounded-[6px] p-1.5 transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)]"
                    >
                      <ThumbsDown className="h-3.5 w-3.5" strokeWidth={1.65} />
                    </button>
                    <button
                      type="button"
                      aria-label="Retry"
                      className="rounded-[6px] p-1.5 transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.65} />
                    </button>
                  </div>
                </article>
              )
            )
          )}
        </div>
      </div>

      {/* Floating Bottom Composer */}
      <div className="px-4 pb-6 sm:px-6">
        <div className="mx-auto max-w-[64ch]">
          <ClaudeComposerShell
            value={draft}
            onChange={setDraft}
            onSubmit={() => submitPrompt(draft)}
            effortLabel={t.effortLabel}
            thinkingLabel={t.thinkingLabel}
            extendedThinking={thinkingEnabled}
            onToggleThinking={() => setThinkingEnabled((v) => !v)}
            placeholder={t.placeholder}
          />
          <p
            style={{ color: "var(--claude-ink-faint)" }}
            className="mt-2 text-center text-[11px]"
          >
            {t.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ClaudeChatExample;
