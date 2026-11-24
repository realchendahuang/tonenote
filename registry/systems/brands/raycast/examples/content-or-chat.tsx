import {
  Bot,
  Check,
  Clipboard,
  Code2,
  Copy,
  CornerDownLeft,
  Cpu,
  Send,
  Sparkles,
  Terminal,
  Wand2,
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
} from "../primitives";

type AiModelId = "fast" | "reasoner" | "local";
type ContextScope = "clipboard" | "terminal" | "window";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  textZh: string;
  textEn: string;
  code?: string;
  latency?: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    textZh:
      "帮我把剪贴板里的 TypeScript 搜索防抖函数改成支持 AbortController 取消，并保留泛型返回类型。",
    textEn:
      "Refactor the TypeScript search debounce helper from my clipboard to support AbortController cancellation while preserving generic return types.",
  },
  {
    id: "m2",
    role: "assistant",
    textZh:
      "已基于剪贴板片段补充 AbortController 信号管理：每次重新触发时自动中止上一笔挂起请求，避免竞态结果覆盖新查询。",
    textEn:
      "Updated your clipboard helper with AbortController lifecycle cleanup: each new keystroke aborts stale in-flight queries to prevent out-of-order overwrites.",
    code: `export function createAbortableSearch<T>(fn: (q: string, signal: AbortSignal) => Promise<T>) {
  let controller: AbortController | null = null;
  return (query: string) => {
    controller?.abort();
    controller = new AbortController();
    return fn(query, controller.signal);
  };
}`,
    latency: "184ms · 148 tok/s",
  },
];

const PRESETS = [
  {
    id: "regex",
    labelZh: "解释正则",
    labelEn: "Explain Regex",
    promptZh: "解释 ^(?:[a-z0-9-]+\\.)+[a-z]{2,}$ 并给出边界测试样例",
    promptEn: "Explain ^(?:[a-z0-9-]+\\.)+[a-z]{2,}$ and list two edge cases",
    replyZh: "该正则用于匹配标准多级域名（如 api.raybar.dev），不允许下划线与前导连字符。",
    replyEn:
      "Matches standard multi-label domains (e.g., api.raybar.dev), disallowing underscores and single-char TLDs.",
    code: `// Valid: api.raybar.dev, docs.core-v2.io
// Invalid: localhost, _test.dev, bad..com`,
  },
  {
    id: "shell",
    labelZh: "清理端口脚本",
    labelEn: "Port Kill Script",
    promptZh: "写一行 macOS zsh 命令释放 5173 端口并打印进程名",
    promptEn: "Write a one-line macOS zsh command to free port 5173 and log PID",
    replyZh: "使用 lsof 精确提取 LISTEN 进程后温和发送 SIGTERM：",
    replyEn: "Query LISTEN sockets via lsof and send a graceful SIGTERM signal:",
    code: `lsof -tiTCP:5173 -sTCP:LISTEN | xargs -r kill -15`,
  },
  {
    id: "sql",
    labelZh: "精简 PR 摘要",
    labelEn: "Summarize PR",
    promptZh: "把当前 diff 整理成 3 条面向发布日志的变更摘要",
    promptEn: "Condense the active diff into 3 release-note bullets",
    replyZh:
      "1) 为本地剪贴板历史新增图片 OCR 检索；2) 支持 ⌘K 操作面板按拼音与首字母模糊过滤；3) 修复外接双屏窗口吸附偏移。",
    replyEn:
      "1) Added on-device OCR search for clipboard images; 2) Enabled fuzzy prefix filtering inside the ⌘K Action Panel; 3) Fixed dual-monitor window snap offsets.",
  },
];

export default function RaycastAiChat({ locale = "zh" }: { locale?: RaycastLocale }) {
  const isZh = locale === "zh";

  const [model, setModel] = React.useState<AiModelId>("fast");
  const [contextScope, setContextScope] = React.useState<ContextScope>("clipboard");
  const [messages, setMessages] = React.useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = React.useState("");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [pastedNotice, setPastedNotice] = React.useState<string | null>(null);

  const modelLabel =
    model === "fast"
      ? isZh
        ? "Swift Mini · 180ms"
        : "Swift Mini · 180ms"
      : model === "reasoner"
        ? isZh
          ? "Deep Reasoner · 深度推理"
          : "Deep Reasoner"
        : isZh
          ? "Local Core · 离线引擎"
          : "Local Core · On-Device";

  const appendUserAndReply = (
    userZh: string,
    userEn: string,
    replyZh: string,
    replyEn: string,
    code?: string
  ) => {
    const ts = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${ts}`, role: "user", textZh: userZh, textEn: userEn },
      {
        id: `a-${ts}`,
        role: "assistant",
        textZh: replyZh,
        textEn: replyEn,
        code,
        latency:
          model === "fast"
            ? "142ms · 164 tok/s"
            : model === "local"
              ? "96ms · Local NPU"
              : "410ms · CoT",
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    appendUserAndReply(
      cleaned,
      cleaned,
      `已基于「${contextScope}」上下文与 ${modelLabel} 完成分析，可直接按 ↵ 粘贴回上一个聚焦窗口。`,
      `Analyzed with "${contextScope}" context via ${modelLabel}. Press ↵ to paste directly into your active window.`,
      `// Quick-Ask context: ${contextScope} (${model})\nexport const status = "ready";`
    );
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ray-bg)",
        color: "var(--ray-ink)",
      }}
      className="ray-root-type ray-ambient-hero min-h-full overflow-x-clip p-4 sm:p-8"
    >
      <div className="mx-auto max-w-4xl space-y-5">
        {/* Top Context Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5">
            <RaycastAppIcon icon={Sparkles} tone="crimson" size="md" />
            <div>
              <h1 className="text-base font-semibold tracking-tight sm:text-lg">
                {isZh ? "AI Quick-Ask 悬浮问答" : "AI Quick-Ask Overlay"}
              </h1>
              <p className="text-xs text-[var(--ray-ink-muted)]">
                {isZh
                  ? "随时按下 ⌘J 唤起，读取当前剪贴板或终端选区"
                  : "Summon anywhere with ⌘J using active clipboard or terminal context"}
              </p>
            </div>
          </div>

          <RaycastSegmentedControl
            value={model}
            onChange={setModel}
            options={[
              { value: "fast", label: isZh ? "极速 Mini" : "Fast Mini" },
              { value: "reasoner", label: isZh ? "深度推理" : "Reasoner" },
              { value: "local", label: isZh ? "本地离线" : "On-Device" },
            ]}
          />
        </div>

        {/* Floating Frosted Quick-Ask Window */}
        <div className="ray-launcher-shell ray-launcher-enter overflow-hidden rounded-[14px]">
          {/* Attached Context Strip */}
          <div
            style={{
              backgroundColor: "var(--ray-bg-translucent)",
              borderColor: "var(--ray-border-subtle)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-medium text-[var(--ray-ink-muted)]">
                {isZh ? "附加上下文：" : "Context:"}
              </span>
              {(
                [
                  { id: "clipboard", icon: Clipboard, zh: "剪贴板", en: "Clipboard" },
                  { id: "terminal", icon: Terminal, zh: "终端输出", en: "Terminal" },
                  { id: "window", icon: Code2, zh: "当前编辑器", en: "Active Editor" },
                ] as const
              ).map((ctx) => {
                const active = contextScope === ctx.id;
                return (
                  <button
                    key={ctx.id}
                    type="button"
                    onClick={() => setContextScope(ctx.id)}
                    style={{
                      backgroundColor: active ? "var(--ray-crimson-soft)" : "transparent",
                      borderColor: active
                        ? "var(--ray-crimson-border)"
                        : "var(--ray-border-subtle)",
                      color: active ? "var(--ray-crimson-text)" : "var(--ray-ink-muted)",
                    }}
                    className="ray-micro inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium"
                  >
                    <RaycastIcon icon={ctx.icon} size="xs" />
                    <span>{isZh ? ctx.zh : ctx.en}</span>
                  </button>
                );
              })}
            </div>

            <RaycastTag tone="neutral" dot={false}>
              <span className="inline-flex items-center gap-1.5">
                <RaycastIcon icon={Cpu} size="xs" />
                <span>{modelLabel}</span>
              </span>
            </RaycastTag>
          </div>

          {/* Conversation Stream */}
          <div className="space-y-4 p-4 sm:p-5">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  style={{
                    backgroundColor: isUser ? "var(--ray-bg-translucent)" : "var(--ray-bg-panel)",
                    borderColor: isUser ? "var(--ray-border-subtle)" : "var(--ray-border)",
                  }}
                  className="min-w-0 space-y-3 rounded-[12px] border p-3.5 sm:p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium">
                      {isUser ? (
                        <span
                          style={{
                            backgroundColor: "var(--ray-bg-selected)",
                            color: "var(--ray-ink)",
                          }}
                          className="inline-flex h-5 w-5 items-center justify-center rounded-[6px] text-[10px] font-semibold"
                        >
                          ME
                        </span>
                      ) : (
                        <RaycastAppIcon icon={Bot} tone="crimson" size="sm" />
                      )}
                      <span>
                        {isUser
                          ? isZh
                            ? "你 · ⌘J 提问"
                            : "You · ⌘J Prompt"
                          : isZh
                            ? "Quick-Ask AI"
                            : "Quick-Ask AI"}
                      </span>
                    </span>

                    {msg.latency ? (
                      <span
                        style={{ fontFamily: "var(--ray-font-mono)" }}
                        className="text-[11px] tabular-nums text-[var(--ray-ink-muted)]"
                      >
                        {msg.latency}
                      </span>
                    ) : null}
                  </div>

                  <p className="text-[13px] leading-relaxed text-[var(--ray-ink-secondary)] sm:text-sm">
                    {isZh ? msg.textZh : msg.textEn}
                  </p>

                  {msg.code ? (
                    <div
                      style={{
                        backgroundColor: "var(--ray-bg-canvas)",
                        borderColor: "var(--ray-border-subtle)",
                      }}
                      className="overflow-hidden rounded-[9px] border"
                    >
                      <div
                        style={{ borderColor: "var(--ray-border-subtle)" }}
                        className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-1.5 text-[11px] text-[var(--ray-ink-muted)]"
                      >
                        <span style={{ fontFamily: "var(--ray-font-mono)" }}>snippet.css</span>
                        <div className="flex items-center gap-1.5">
                          <RaycastButton
                            variant="ghost"
                            size="xs"
                            onClick={() => setCopiedId(msg.id)}
                          >
                            <RaycastIcon icon={copiedId === msg.id ? Check : Copy} size="xs" />
                            <span>
                              {copiedId === msg.id
                                ? isZh
                                  ? "已复制"
                                  : "Copied"
                                : isZh
                                  ? "复制"
                                  : "Copy"}
                            </span>
                          </RaycastButton>
                          <RaycastButton
                            variant="glass"
                            size="xs"
                            onClick={() =>
                              setPastedNotice(
                                isZh
                                  ? "已粘贴代码至前一个聚焦编辑器"
                                  : "Pasted snippet into active editor"
                              )
                            }
                          >
                            <RaycastIcon icon={CornerDownLeft} size="xs" />
                            <span>{isZh ? "粘贴到应用" : "Paste"}</span>
                          </RaycastButton>
                        </div>
                      </div>
                      <pre
                        style={{ fontFamily: "var(--ray-font-mono)" }}
                        className="whitespace-pre-wrap break-words p-3 text-[11.5px] leading-relaxed text-[var(--ray-ink)]"
                      >
                        {msg.code}
                      </pre>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Preset Prompt Chips + Live Composer */}
          <div
            style={{ borderColor: "var(--ray-border-subtle)" }}
            className="space-y-3 border-t p-4"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    appendUserAndReply(
                      preset.promptZh,
                      preset.promptEn,
                      preset.replyZh,
                      preset.replyEn,
                      preset.code
                    )
                  }
                  style={{
                    backgroundColor: "var(--ray-bg-translucent)",
                    borderColor: "var(--ray-border-subtle)",
                    color: "var(--ray-ink-secondary)",
                  }}
                  className="ray-micro inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs hover:border-[var(--ray-crimson-border)] hover:text-[var(--ray-ink)]"
                >
                  <RaycastIcon icon={Wand2} size="xs" className="text-[var(--ray-crimson)]" />
                  <span>{isZh ? preset.labelZh : preset.labelEn}</span>
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              style={{
                backgroundColor: "var(--ray-bg-surface)",
                borderColor: "var(--ray-border)",
              }}
              className="flex items-center gap-2 rounded-[10px] border px-3 py-2"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  isZh
                    ? "继续追问，或输入 / 触发内置 AI 指令…"
                    : "Ask a follow-up or type / for AI commands..."
                }
                aria-label={isZh ? "向 AI Quick-Ask 提问" : "Ask AI Quick-Ask"}
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--ray-ink)] placeholder:text-[var(--ray-ink-subtle)] focus:outline-none"
              />
              <RaycastButton type="submit" variant="crimson" size="xs">
                <RaycastIcon icon={Send} size="xs" />
                <span>{isZh ? "发送" : "Ask"}</span>
              </RaycastButton>
            </form>
          </div>

          {/* Footer Action Bar */}
          <div
            style={{
              backgroundColor: "var(--ray-bg-translucent)",
              borderColor: "var(--ray-border-subtle)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2 text-xs text-[var(--ray-ink-muted)]"
          >
            <span className="inline-flex min-w-0 items-center gap-2">
              <RaycastPrismMark className="h-4 w-4 shrink-0" />
              <span className="truncate">
                {pastedNotice ??
                  (isZh
                    ? "端到端隐私模式 · 对话不用于训练"
                    : "Zero data retention · Local-first privacy")}
              </span>
            </span>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span>{isZh ? "复制最新回答" : "Copy Answer"}</span>
                <RaycastShortcut keys={["⇧", "⌘", "C"]} />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span>{isZh ? "粘贴" : "Paste"}</span>
                <RaycastKbd>↵</RaycastKbd>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
