import {
  Check,
  ChevronDown,
  Copy,
  MessageSquare,
  PanelLeft,
  Paperclip,
  Plus,
  RefreshCw,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import * as React from "react";
import {
  OAI_MODELS,
  OaiHealthDot,
  OaiIcon,
  type OaiModelSpec,
  OaiSendButton,
  VeritasMark,
} from "../primitives";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: { zh: string; en: string };
  code?: {
    lang: string;
    snippet: string;
  };
}

interface ChatThread {
  id: string;
  title: { zh: string; en: string };
  updated: { zh: string; en: string };
  messages: ChatMessage[];
}

const INITIAL_THREADS: ChatThread[] = [
  {
    id: "stream-abort",
    title: { zh: "SSE 流式解析与中断信号", en: "Abort-safe SSE stream parser" },
    updated: { zh: "今天", en: "Today" },
    messages: [
      {
        id: "m1",
        role: "user",
        text: {
          zh: "写一个极简的 TypeScript 流式读取器，支持用户点击停止按钮时立刻释放连接。",
          en: "Write a minimal TypeScript stream reader that cleanly closes when the user clicks Stop.",
        },
      },
      {
        id: "m2",
        role: "assistant",
        text: {
          zh: "将 AbortController 绑定到 fetch，并在 reader.read() 循环中响应中断。下面这段实现无额外依赖，可直接用于流式对话线程：",
          en: "Bind an AbortController to fetch and release the reader lock inside a finally block. This zero-dependency helper drops directly into any conversational UI:",
        },
        code: {
          lang: "ts",
          snippet: `export async function* streamTokens(url: string, signal: AbortSignal) {\n  const res = await fetch(url, { signal });\n  if (!res.body) return;\n  const reader = res.body.getReader();\n  const decoder = new TextDecoder();\n  try {\n    while (true) {\n      const { value, done } = await reader.read();\n      if (done) break;\n      yield decoder.decode(value, { stream: true });\n    }\n  } finally {\n    reader.releaseLock();\n  }\n}`,
        },
      },
    ],
  },
  {
    id: "pricing-copy",
    title: { zh: "克制语气的产品文案润色", en: "Calm release notes polish" },
    updated: { zh: "昨天", en: "Yesterday" },
    messages: [
      {
        id: "m3",
        role: "user",
        text: {
          zh: "如何让 AI 对话界面的设计规范听起来专业且不浮夸？",
          en: "How do we make conversational AI guidelines sound precise instead of promotional?",
        },
      },
      {
        id: "m4",
        role: "assistant",
        text: {
          zh: "用可验证的几何与对比度指标替代空泛形容词：说明 24px 输入舱圆角、68ch 舒适行宽，以及仅在接口健康指示中使用 #10a37f，就能让工程与设计团队立刻对齐。",
          en: "Replace adjectives with measurable craft rules: specify the 24px composer capsule, a 68ch reading measure, and strict restraint on #10a37f for API health dots only.",
        },
      },
    ],
  },
];

export default function OpenAIContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [threads, setThreads] = React.useState<ChatThread[]>(INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = React.useState<string>(INITIAL_THREADS[0].id);
  const [modelId, setModelId] = React.useState<OaiModelSpec["id"]>("veritas-4.5");
  const [modelMenuOpen, setModelMenuOpen] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<Record<string, "up" | "down">>({});

  const activeThread = threads.find((t) => t.id === activeThreadId) ?? threads[0];
  const activeModel = OAI_MODELS.find((m) => m.id === modelId) ?? OAI_MODELS[0];

  const handleCopy = (key: string) => {
    setCopiedId(key);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  const handleSend = () => {
    const clean = draft.trim();
    if (!clean || streaming) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: { zh: clean, en: clean },
    };
    setThreads((prev) =>
      prev.map((t) => (t.id === activeThread.id ? { ...t, messages: [...t.messages, userMsg] } : t))
    );
    setDraft("");
    setStreaming(true);

    window.setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: {
          zh: `已使用 ${activeModel.label} 完成流式推理：建议保持回答直接落在纯色画布上，避免嵌套多层边框，同时在工具栏保留复制与重新生成两个低干扰入口。`,
          en: `Synthesized with ${activeModel.label}: Keep responses directly on the open canvas without nested card borders, pairing each turn with quiet copy and regenerate controls.`,
        },
      };
      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThread.id ? { ...t, messages: [...t.messages, replyMsg] } : t
        )
      );
      setStreaming(false);
    }, 700);
  };

  const handleNewChat = () => {
    const newId = `chat-${Date.now()}`;
    const nextThread: ChatThread = {
      id: newId,
      title: { zh: "新的对话线程", en: "New conversation" },
      updated: { zh: "刚刚", en: "Just now" },
      messages: [
        {
          id: `welcome-${Date.now()}`,
          role: "assistant",
          text: {
            zh: "已开启极净新对话。你可以粘贴代码、文档摘要或直接提问。",
            en: "Fresh thread ready. Paste code, draft prose, or ask anything below.",
          },
        },
      ],
    };
    setThreads((prev) => [nextThread, ...prev]);
    setActiveThreadId(newId);
    setStreaming(false);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--oai-bg-canvas)",
        color: "var(--oai-ink)",
        fontFamily: "var(--oai-font-sans)",
      }}
      className="flex min-h-full w-full overflow-x-hidden"
    >
      {/* Left History Sidebar (#f9f9f9 Light / #171717 Dark) */}
      {sidebarOpen ? (
        <aside
          style={{
            backgroundColor: "var(--oai-bg-sidebar)",
            borderColor: "var(--oai-border)",
          }}
          className="hidden w-60 shrink-0 flex-col border-r p-3 md:flex"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 px-1">
              <VeritasMark className="h-5 w-5 text-[var(--oai-ink)]" />
              <span className="text-xs font-semibold">{isZh ? "清朗对话" : "Veritas"}</span>
            </div>
            <button
              type="button"
              onClick={handleNewChat}
              aria-label={isZh ? "新建对话" : "New chat"}
              className="oai-control inline-flex h-7.5 w-7.5 cursor-pointer items-center justify-center rounded-full text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-hover)] hover:text-[var(--oai-ink)]"
            >
              <OaiIcon icon={Plus} size="sm" />
            </button>
          </div>

          <div className="flex-1 space-y-1">
            <div className="px-2 py-1 text-[10px] font-medium text-[var(--oai-ink-muted)]">
              {isZh ? "最近对话" : "Recent"}
            </div>
            {threads.map((t) => {
              const active = t.id === activeThread.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveThreadId(t.id)}
                  style={{
                    backgroundColor: active ? "var(--oai-bg-hover)" : "transparent",
                    borderRadius: "var(--oai-radius-sm)",
                  }}
                  className="oai-control flex w-full cursor-pointer items-center gap-2 px-2.5 py-2 text-left text-xs text-[var(--oai-ink)] hover:bg-[var(--oai-bg-hover)]"
                >
                  <OaiIcon icon={MessageSquare} size="xs" className="text-[var(--oai-ink-muted)]" />
                  <span className="min-w-0 flex-1 truncate font-medium">{t.title[locale]}</span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-[var(--oai-border)] pt-3">
            <OaiHealthDot
              status="healthy"
              label={isZh ? "端点在线 · 99.98%" : "API Healthy · 99.98%"}
            />
          </div>
        </aside>
      ) : null}

      {/* Main Conversational Column */}
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        {/* Top Thread Bar with Model Switcher */}
        <header className="flex items-center justify-between gap-2 border-b border-[var(--oai-border)] px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label={isZh ? "切换历史侧栏" : "Toggle sidebar"}
              className="oai-control hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-surface)] md:inline-flex"
            >
              <OaiIcon icon={PanelLeft} size="sm" />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setModelMenuOpen((v) => !v)}
                aria-expanded={modelMenuOpen}
                className="oai-control inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-[var(--oai-ink)] hover:bg-[var(--oai-bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)]"
              >
                <span>{activeModel.label}</span>
                <OaiIcon icon={ChevronDown} size="xs" className="text-[var(--oai-ink-muted)]" />
              </button>
              {modelMenuOpen ? (
                <div
                  style={{
                    backgroundColor: "var(--oai-bg-elevated)",
                    borderColor: "var(--oai-border-strong)",
                    borderRadius: "var(--oai-radius-md)",
                    boxShadow: "var(--oai-shadow-popover)",
                  }}
                  className="absolute top-10 left-0 z-20 w-60 space-y-1 border p-1.5"
                >
                  {OAI_MODELS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setModelId(m.id);
                        setModelMenuOpen(false);
                      }}
                      style={{
                        backgroundColor: m.id === modelId ? "var(--oai-bg-surface)" : "transparent",
                        borderRadius: "var(--oai-radius-sm)",
                      }}
                      className="oai-control block w-full cursor-pointer px-2.5 py-2 text-left hover:bg-[var(--oai-bg-surface)]"
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>{m.label}</span>
                        <span className="text-[10px] text-[var(--oai-ink-muted)]">
                          {m.contextWindow}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--oai-ink-secondary)]">
                        {m.summary[locale]}
                      </div>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <OaiHealthDot status="healthy" label={isZh ? "流式正常" : "Stream Ready"} />
            <button
              type="button"
              onClick={handleNewChat}
              className="oai-control inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--oai-bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--oai-ink)] hover:bg-[var(--oai-bg-hover)] md:hidden"
            >
              <OaiIcon icon={Plus} size="xs" />
              <span>{isZh ? "新对话" : "New"}</span>
            </button>
          </div>
        </header>

        {/* Airy Reading Column (~68ch) */}
        <div className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-6 sm:px-6">
          {activeThread.messages.map((msg) =>
            msg.role === "user" ? (
              <div key={msg.id} className="oai-msg-in flex justify-end">
                <div
                  style={{
                    backgroundColor: "var(--oai-bg-bubble)",
                    borderRadius: "var(--oai-radius-bubble)",
                  }}
                  className="max-w-[85%] px-4 py-2.5 text-sm leading-relaxed text-[var(--oai-ink)]"
                >
                  {msg.text[locale]}
                </div>
              </div>
            ) : (
              <div key={msg.id} className="oai-msg-in flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--oai-border-strong)] bg-[var(--oai-bg-elevated)]">
                  <VeritasMark className="h-4 w-4 text-[var(--oai-ink)]" />
                </div>
                <div className="min-w-0 flex-1 space-y-3">
                  <p className="text-[15px] leading-[1.68] text-[var(--oai-ink)]">
                    {msg.text[locale]}
                  </p>
                  {msg.code ? (
                    <div
                      style={{
                        backgroundColor: "var(--oai-bg-code)",
                        borderColor: "var(--oai-border)",
                        borderRadius: "var(--oai-radius-md)",
                      }}
                      className="overflow-hidden border"
                    >
                      <div className="flex items-center justify-between border-b border-[var(--oai-border)] px-3.5 py-2 text-[11px] text-[var(--oai-ink-muted)]">
                        <span style={{ fontFamily: "var(--oai-font-mono)" }}>{msg.code.lang}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id)}
                          className="oai-control inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-0.5 font-medium text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-hover)] hover:text-[var(--oai-ink)]"
                        >
                          <OaiIcon icon={copiedId === msg.id ? Check : Copy} size="xs" />
                          <span>
                            {copiedId === msg.id
                              ? isZh
                                ? "已复制"
                                : "Copied"
                              : isZh
                                ? "复制代码"
                                : "Copy code"}
                          </span>
                        </button>
                      </div>
                      <pre
                        style={{ fontFamily: "var(--oai-font-mono)" }}
                        className="overflow-x-auto p-3.5 text-xs leading-relaxed text-[var(--oai-ink)]"
                      >
                        <code>{msg.code.snippet}</code>
                      </pre>
                    </div>
                  ) : null}

                  {/* Quiet Assistant Message Actions */}
                  <div className="flex items-center gap-1 text-[var(--oai-ink-muted)]">
                    <button
                      type="button"
                      onClick={() => handleCopy(`txt-${msg.id}`)}
                      aria-label={isZh ? "复制回复" : "Copy response"}
                      className="oai-control inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md hover:bg-[var(--oai-bg-surface)] hover:text-[var(--oai-ink)]"
                    >
                      <OaiIcon icon={copiedId === `txt-${msg.id}` ? Check : Copy} size="xs" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeedback((f) => ({ ...f, [msg.id]: "up" }))}
                      aria-label={isZh ? "有帮助" : "Good response"}
                      style={{
                        color: feedback[msg.id] === "up" ? "var(--oai-health-ink)" : undefined,
                      }}
                      className="oai-control inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md hover:bg-[var(--oai-bg-surface)] hover:text-[var(--oai-ink)]"
                    >
                      <OaiIcon icon={ThumbsUp} size="xs" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeedback((f) => ({ ...f, [msg.id]: "down" }))}
                      aria-label={isZh ? "需改进" : "Bad response"}
                      style={{
                        color: feedback[msg.id] === "down" ? "var(--oai-danger-ink)" : undefined,
                      }}
                      className="oai-control inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md hover:bg-[var(--oai-bg-surface)] hover:text-[var(--oai-ink)]"
                    >
                      <OaiIcon icon={ThumbsDown} size="xs" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStreaming(true);
                        window.setTimeout(() => setStreaming(false), 550);
                      }}
                      aria-label={isZh ? "重新生成" : "Regenerate"}
                      className="oai-control inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md hover:bg-[var(--oai-bg-surface)] hover:text-[var(--oai-ink)]"
                    >
                      <OaiIcon icon={RefreshCw} size="xs" />
                    </button>
                  </div>
                </div>
              </div>
            )
          )}

          {streaming ? (
            <div className="flex items-center gap-3 text-xs text-[var(--oai-ink-secondary)]">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--oai-border-strong)]">
                <VeritasMark className="h-4 w-4 text-[var(--oai-ink)]" />
              </div>
              <span className="inline-flex items-center gap-2">
                <span>{isZh ? "正在生成回复" : "Streaming response"}</span>
                <span className="oai-stream-dot h-2 w-2 rounded-full bg-[var(--oai-ink)]" />
              </span>
            </div>
          ) : null}
        </div>

        {/* Sticky Bottom 24px Composer Capsule */}
        <div className="mx-auto w-full max-w-3xl px-4 pb-5 sm:px-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{
              backgroundColor: "var(--oai-bg-surface)",
              borderColor: "var(--oai-border)",
              borderRadius: "var(--oai-radius-composer)",
              boxShadow: "var(--oai-shadow-composer)",
            }}
            className="oai-composer-ring flex items-end gap-2 border py-2.5 pr-2.5 pl-4"
          >
            <button
              type="button"
              aria-label={isZh ? "上传文件" : "Attach file"}
              className="oai-control mb-0.5 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-hover)] hover:text-[var(--oai-ink)]"
            >
              <OaiIcon icon={Paperclip} size="sm" />
            </button>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label={isZh ? "继续追问" : "Reply to thread"}
              placeholder={
                isZh ? `向 ${activeModel.label} 发送追问…` : `Message ${activeModel.label}…`
              }
              className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-[var(--oai-ink)] outline-none placeholder:text-[var(--oai-ink-muted)]"
            />
            <OaiSendButton
              streaming={streaming}
              disabled={draft.trim().length === 0}
              onClick={() => (streaming ? setStreaming(false) : handleSend())}
              ariaLabel={
                streaming
                  ? isZh
                    ? "停止流式生成"
                    : "Stop streaming"
                  : isZh
                    ? "发送消息"
                    : "Send message"
              }
            />
          </form>
          <p className="mt-2 text-center text-[11px] text-[var(--oai-ink-muted)]">
            {isZh
              ? "Veritas 可能会产生事实偏差，重要生产配置请结合代码审校。"
              : "Veritas can make mistakes. Verify critical production specs before deployment."}
          </p>
        </div>
      </div>
    </div>
  );
}
