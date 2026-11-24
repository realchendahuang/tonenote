import {
  ArrowUpRight,
  AudioLines,
  ChevronDown,
  Code2,
  Compass,
  FileCode2,
  FileText,
  Globe,
  Lightbulb,
  PanelLeft,
  Paperclip,
  PenSquare,
  Search,
  Wand2,
} from "lucide-react";
import * as React from "react";
import {
  OAI_MODELS,
  OaiButton,
  OaiHealthDot,
  OaiIcon,
  type OaiModelSpec,
  OaiSendButton,
  VeritasMark,
} from "../primitives";

type ComposerMode = "default" | "search" | "research" | "canvas" | "reason";

interface HistoryThread {
  id: string;
  group: "today" | "week";
  title: { zh: string; en: string };
  prompt: { zh: string; en: string };
  mode: ComposerMode;
}

const HISTORY_THREADS: HistoryThread[] = [
  {
    id: "sse-parser",
    group: "today",
    title: { zh: "SSE 流式解析器重构", en: "SSE stream parser refactor" },
    prompt: {
      zh: "帮我把这段 SSE 文本流解析器改写为支持 AbortSignal 的 TypeScript 异步生成器。",
      en: "Rewrite this SSE stream parser as a clean TypeScript async generator with AbortSignal support.",
    },
    mode: "canvas",
  },
  {
    id: "rfc-notes",
    group: "today",
    title: { zh: "数据库迁移 RFC 风险摘要", en: "Database migration RFC risks" },
    prompt: {
      zh: "将这份 12 页数据库迁移 RFC 浓缩为 3 条关键风险与 1 份回滚清单。",
      en: "Condense this 12-page database migration RFC into 3 primary risks and a rollback checklist.",
    },
    mode: "reason",
  },
  {
    id: "latency-bench",
    group: "week",
    title: { zh: "欧洲边缘节点延迟调研", en: "EU edge inference latency study" },
    prompt: {
      zh: "对比 Frankfurt、Dublin 与 Stockholm 三个边缘区域的推理首字延迟与冷启动表现。",
      en: "Compare TTFT and cold-start variance across Frankfurt, Dublin, and Stockholm inference edges.",
    },
    mode: "research",
  },
  {
    id: "json-schema",
    group: "week",
    title: { zh: "工单分流严格 Schema", en: "Support triage strict JSON schema" },
    prompt: {
      zh: "为客服工单自动分类接口生成一个严格 JSON Schema 及 2 条边界用例。",
      en: "Generate a strict JSON Schema and 2 edge-case fixtures for support ticket triage.",
    },
    mode: "default",
  },
];

const RESEARCH_DISPATCHES = [
  {
    date: "May 2026",
    category: { zh: "研究", en: "Research" },
    title: {
      zh: "长程工具调用中的可验证推理链与中断恢复",
      en: "Verifiable reasoning chains and clean interruption recovery in long-horizon tool use",
    },
    readTime: "6 min",
  },
  {
    date: "Apr 2026",
    category: { zh: "产品", en: "Product" },
    title: {
      zh: "Veritas Canvas：并排文档修订与即时代码差异预览",
      en: "Introducing Canvas: side-by-side prose editing and inline code diff previews",
    },
    readTime: "4 min",
  },
  {
    date: "Mar 2026",
    category: { zh: "安全", en: "Safety" },
    title: {
      zh: "零数据留存 (ZDR) 推理端点与细粒度组织密钥审计报告",
      en: "Zero Data Retention inference endpoints and scoped organization key audit",
    },
    readTime: "5 min",
  },
];

export default function OpenAILandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [activeThreadId, setActiveThreadId] = React.useState<string | null>(null);
  const [prompt, setPrompt] = React.useState("");
  const [composerMode, setComposerMode] = React.useState<ComposerMode>("default");
  const [modelId, setModelId] = React.useState<OaiModelSpec["id"]>("veritas-4.5");
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [streaming, setStreaming] = React.useState(false);
  const [previewAnswer, setPreviewAnswer] = React.useState<{
    text: string;
    mode: ComposerMode;
    thoughtSummary?: string;
    sources?: string[];
    canvasSnippet?: string;
  } | null>(null);

  const activeModel = OAI_MODELS.find((m) => m.id === modelId) ?? OAI_MODELS[0];

  const modeToggles: {
    id: Exclude<ComposerMode, "default">;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    label: { zh: string; en: string };
  }[] = [
    { id: "search", icon: Globe, label: { zh: "联网搜索", en: "Search" } },
    { id: "research", icon: Compass, label: { zh: "深度研究", en: "Deep Research" } },
    { id: "canvas", icon: FileCode2, label: { zh: "Canvas", en: "Canvas" } },
    { id: "reason", icon: Lightbulb, label: { zh: "深度推理", en: "Reason" } },
  ];

  const starterPills = [
    {
      icon: Code2,
      mode: "canvas" as ComposerMode,
      label: isZh ? "重构异步流式解析器" : "Refactor an async stream parser",
      prompt: isZh
        ? "帮我把这段 SSE 文本流解析器改写为支持 AbortSignal 的 TypeScript 异步生成器。"
        : "Rewrite this SSE stream parser as a clean TypeScript async generator with AbortSignal support.",
    },
    {
      icon: FileText,
      mode: "reason" as ComposerMode,
      label: isZh ? "提炼技术评审 RFC 风险" : "Distill an RFC into risks",
      prompt: isZh
        ? "将这份 12 页数据库迁移 RFC 浓缩为 3 条关键风险与 1 份回滚清单。"
        : "Condense this 12-page database migration RFC into 3 primary risks and a rollback checklist.",
    },
    {
      icon: Globe,
      mode: "search" as ComposerMode,
      label: isZh ? "核查最新边缘推理延迟" : "Check edge latency benchmarks",
      prompt: isZh
        ? "整理近期欧洲与亚太边缘节点的推理首字延迟数据，并标出参考来源。"
        : "Summarize recent EU and APAC edge inference TTFT benchmarks with cited sources.",
    },
    {
      icon: Wand2,
      mode: "default" as ComposerMode,
      label: isZh ? "生成严格 JSON Schema" : "Design a strict JSON schema",
      prompt: isZh
        ? "为客服工单自动分类接口生成一个严格 JSON Schema 及 2 条边界用例。"
        : "Generate a strict JSON Schema and 2 edge-case fixtures for support ticket triage.",
    },
  ];

  const runPrompt = (overridePrompt?: string, overrideMode?: ComposerMode) => {
    const text = (overridePrompt ?? prompt).trim();
    if (!text) return;
    const mode = overrideMode ?? composerMode;
    setPrompt(text);
    setComposerMode(mode);
    setStreaming(true);
    setPreviewAnswer(null);

    window.setTimeout(() => {
      setStreaming(false);
      setPreviewAnswer({
        mode,
        text: isZh
          ? `已路由至 ${activeModel.label}（首字延迟 ${activeModel.latencyMs}ms）：建议将任务拆分为「输入契约校验 → 可中断流式消费 → 幂等重试」三段，在客户端保留纯单色状态指示，让推理结论直接呈现于正文栏。`
          : `Routed to ${activeModel.label} (TTFT ${activeModel.latencyMs}ms): Structure the pipeline into three quiet stages — schema validation, AbortSignal-safe streaming, and idempotent retries — keeping feedback purely typographic.`,
        thoughtSummary:
          mode === "reason" || mode === "research"
            ? isZh
              ? "已思考 4 秒 · 对比 3 种背压取消策略并验证错误恢复路径"
              : "Thought for 4 seconds · Compared 3 cancellation strategies and verified recovery paths"
            : undefined,
        sources:
          mode === "search" || mode === "research"
            ? ["platform.veritas.dev/streaming", "status.veritas.dev/eu-edge", "rfc-9110/sse-retry"]
            : undefined,
        canvasSnippet:
          mode === "canvas"
            ? `export async function* readEventStream(
  body: ReadableStream<Uint8Array>,
  signal: AbortSignal
) {
  const reader = body.getReader();
  try {
    while (!signal.aborted) {
      const { value, done } = await reader.read();
      if (done) break;
      yield new TextDecoder().decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}`
            : undefined,
      });
    }, 520);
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
      {/* Collapsible ChatGPT Sidebar Rail (#f9f9f9 light / #171717 dark) */}
      {sidebarOpen ? (
        <aside
          style={{
            backgroundColor: "var(--oai-bg-sidebar)",
            borderColor: "var(--oai-border)",
          }}
          className="hidden w-60 shrink-0 flex-col justify-between border-r p-3 md:flex"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 px-1">
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label={isZh ? "收起侧边栏" : "Close sidebar"}
                className="oai-control inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-hover)] hover:text-[var(--oai-ink)]"
              >
                <OaiIcon icon={PanelLeft} size="sm" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveThreadId(null);
                  setPrompt("");
                  setPreviewAnswer(null);
                  setComposerMode("default");
                }}
                aria-label={isZh ? "新建对话" : "New chat"}
                className="oai-control inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-hover)] hover:text-[var(--oai-ink)]"
              >
                <OaiIcon icon={PenSquare} size="sm" />
              </button>
            </div>

            <div className="space-y-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => {
                  setActiveThreadId(null);
                  setPrompt("");
                  setPreviewAnswer(null);
                }}
                className="oai-control flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[var(--oai-ink)] hover:bg-[var(--oai-bg-hover)]"
              >
                <VeritasMark className="h-4 w-4 text-[var(--oai-ink)]" />
                <span>{isZh ? "Veritas 对话" : "Veritas"}</span>
              </button>
              <button
                type="button"
                onClick={() => setComposerMode("search")}
                className="oai-control flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-hover)] hover:text-[var(--oai-ink)]"
              >
                <OaiIcon icon={Search} size="xs" />
                <span>{isZh ? "检索历史会话" : "Search chats"}</span>
              </button>
              <button
                type="button"
                onClick={() => setComposerMode("research")}
                className="oai-control flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-hover)] hover:text-[var(--oai-ink)]"
              >
                <OaiIcon icon={Compass} size="xs" />
                <span>{isZh ? "深度研究报告" : "Deep Research"}</span>
              </button>
            </div>

            {/* Thread History Groups */}
            {(["today", "week"] as const).map((group) => (
              <div key={group} className="space-y-1">
                <div className="px-2.5 text-[11px] font-medium text-[var(--oai-ink-muted)]">
                  {group === "today"
                    ? isZh
                      ? "今天"
                      : "Today"
                    : isZh
                      ? "过去 7 天"
                      : "Previous 7 Days"}
                </div>
                <div className="space-y-0.5">
                  {HISTORY_THREADS.filter((t) => t.group === group).map((thread) => {
                    const selected = activeThreadId === thread.id;
                    return (
                      <button
                        key={thread.id}
                        type="button"
                        onClick={() => {
                          setActiveThreadId(thread.id);
                          runPrompt(thread.prompt[locale], thread.mode);
                        }}
                        style={{
                          backgroundColor: selected ? "var(--oai-bg-hover)" : "transparent",
                        }}
                        className="oai-control block w-full cursor-pointer truncate rounded-lg px-2.5 py-1.5 text-left text-xs text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-hover)] hover:text-[var(--oai-ink)]"
                      >
                        {thread.title[locale]}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{ borderColor: "var(--oai-border)" }}
            className="border-t pt-3 text-[11px] text-[var(--oai-ink-secondary)]"
          >
            <OaiHealthDot
              status="healthy"
              label={isZh ? "推理集群 99.98% 可用" : "All APIs 99.98% operational"}
            />
          </div>
        </aside>
      ) : null}

      {/* Main Conversational Viewport */}
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        {/* Whisper-quiet Top Bar */}
        <header className="px-4 py-3 sm:px-6">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              {!sidebarOpen ? (
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label={isZh ? "展开侧边栏" : "Open sidebar"}
                  className="oai-control hidden h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-surface)] hover:text-[var(--oai-ink)] md:inline-flex"
                >
                  <OaiIcon icon={PanelLeft} size="sm" />
                </button>
              ) : null}

              {/* Model Switcher */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-expanded={menuOpen}
                  style={{ fontFamily: "var(--oai-font-display)" }}
                  className="oai-control inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold tracking-[-0.02em] text-[var(--oai-ink)] hover:bg-[var(--oai-bg-surface)] focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)] focus-visible:outline-none"
                >
                  <VeritasMark className="h-5 w-5 text-[var(--oai-ink)] md:hidden" />
                  <span>{activeModel.label}</span>
                  <OaiIcon icon={ChevronDown} size="xs" className="text-[var(--oai-ink-muted)]" />
                </button>
                {menuOpen ? (
                  <div
                    style={{
                      backgroundColor: "var(--oai-bg-elevated)",
                      borderColor: "var(--oai-border-strong)",
                      borderRadius: "var(--oai-radius-md)",
                      boxShadow: "var(--oai-shadow-popover)",
                    }}
                    className="absolute top-10 left-0 z-20 w-64 space-y-1 border p-1.5"
                  >
                    {OAI_MODELS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setModelId(m.id);
                          setMenuOpen(false);
                        }}
                        style={{
                          backgroundColor:
                            m.id === modelId ? "var(--oai-bg-surface)" : "transparent",
                          borderRadius: "var(--oai-radius-sm)",
                        }}
                        className="oai-control block w-full cursor-pointer px-2.5 py-2 text-left hover:bg-[var(--oai-bg-surface)]"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold text-[var(--oai-ink)]">
                          <span>{m.label}</span>
                          <span className="text-[10px] font-medium text-[var(--oai-ink-muted)]">
                            {m.tag[locale]}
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
              <OaiButton variant="ghost" size="sm" className="hidden sm:inline-flex">
                {isZh ? "API 平台" : "API Platform"}
              </OaiButton>
              <OaiButton variant="outline" size="sm">
                {isZh ? "临时对话" : "Temporary"}
              </OaiButton>
              <OaiButton variant="primary" size="sm">
                {isZh ? "登录" : "Log in"}
              </OaiButton>
            </div>
          </div>
        </header>

        {/* Center Airy Prompt Stage */}
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-12">
          <div className="space-y-6 text-center">
            <h1
              style={{ fontFamily: "var(--oai-font-display)" }}
              className="text-2xl font-semibold tracking-[-0.03em] sm:text-[34px]"
            >
              {isZh ? "今天想一起推进什么？" : "What can I help with?"}
            </h1>

            {/* Signature 24px Floating Composer Capsule with Mode Controls */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runPrompt();
              }}
              style={{
                backgroundColor: "var(--oai-bg-surface)",
                borderColor: "var(--oai-border)",
                borderRadius: "var(--oai-radius-composer)",
                boxShadow: "var(--oai-shadow-composer)",
              }}
              className="oai-composer-ring border p-3 text-left"
            >
              <textarea
                rows={2}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    runPrompt();
                  }
                }}
                aria-label={isZh ? "输入你的问题" : "Ask anything"}
                placeholder={
                  isZh
                    ? "向 Veritas 提问、搜索实时资料或打开 Canvas 协作…"
                    : "Ask anything, search the web, or open Canvas…"
                }
                className="w-full resize-none bg-transparent px-2.5 pt-1 text-[15px] leading-relaxed text-[var(--oai-ink)] outline-none placeholder:text-[var(--oai-ink-muted)]"
              />

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={isZh ? "添加附件" : "Attach file"}
                    className="oai-control inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--oai-border)] text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-hover)] hover:text-[var(--oai-ink)]"
                  >
                    <OaiIcon icon={Paperclip} size="xs" />
                  </button>

                  {modeToggles.map((toggle) => {
                    const active = composerMode === toggle.id;
                    return (
                      <button
                        key={toggle.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setComposerMode(active ? "default" : toggle.id)}
                        style={{
                          backgroundColor: active ? "var(--oai-action)" : "var(--oai-bg-elevated)",
                          color: active ? "var(--oai-action-ink)" : "var(--oai-ink-secondary)",
                          borderColor: active ? "var(--oai-action)" : "var(--oai-border-strong)",
                        }}
                        className="oai-control inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)] focus-visible:outline-none"
                      >
                        <OaiIcon icon={toggle.icon} size="xs" />
                        <span>{toggle.label[locale]}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  {prompt.trim().length === 0 && !streaming ? (
                    <button
                      type="button"
                      onClick={() => runPrompt(starterPills[0].prompt, "canvas")}
                      aria-label={isZh ? "语音对话模式" : "Start voice mode"}
                      style={{
                        backgroundColor: "var(--oai-action)",
                        color: "var(--oai-action-ink)",
                      }}
                      className="oai-control inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium"
                    >
                      <OaiIcon icon={AudioLines} size="xs" />
                      <span>{isZh ? "语音" : "Voice"}</span>
                    </button>
                  ) : (
                    <OaiSendButton
                      streaming={streaming}
                      disabled={prompt.trim().length === 0 && !streaming}
                      onClick={() => (streaming ? setStreaming(false) : runPrompt())}
                      ariaLabel={
                        streaming ? (isZh ? "停止生成" : "Stop generating") : isZh ? "发送" : "Send"
                      }
                    />
                  )}
                </div>
              </div>
            </form>

            {/* Starter Prompt Pills */}
            <div className="flex flex-wrap justify-center gap-2">
              {starterPills.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => runPrompt(item.prompt, item.mode)}
                  style={{
                    backgroundColor: "var(--oai-bg-elevated)",
                    borderColor: "var(--oai-border-strong)",
                  }}
                  className="oai-control inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-surface)] hover:text-[var(--oai-ink)] focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)] focus-visible:outline-none"
                >
                  <OaiIcon icon={item.icon} size="xs" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* Bubble-Free Streaming Answer + Mode Artifacts */}
            {streaming || previewAnswer ? (
              <div className="oai-msg-in mx-auto max-w-2xl border-t border-[var(--oai-border)] pt-6 text-left">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--oai-border-strong)] bg-[var(--oai-bg-elevated)]">
                    <VeritasMark className="h-4 w-4 text-[var(--oai-ink)]" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--oai-ink-secondary)]">
                      <span>{activeModel.label}</span>
                      {streaming ? (
                        <span className="oai-stream-dot h-2 w-2 rounded-full bg-[var(--oai-ink)]" />
                      ) : (
                        <OaiHealthDot
                          status="healthy"
                          pulse={false}
                          label={`${activeModel.latencyMs}ms`}
                        />
                      )}
                    </div>

                    {previewAnswer?.thoughtSummary && !streaming ? (
                      <div
                        style={{
                          borderColor: "var(--oai-border-strong)",
                          color: "var(--oai-ink-secondary)",
                        }}
                        className="border-l-2 pl-3 text-xs"
                      >
                        {previewAnswer.thoughtSummary}
                      </div>
                    ) : null}

                    <p className="text-sm leading-relaxed text-[var(--oai-ink)]">
                      {streaming
                        ? isZh
                          ? "正在整理上下文并流式生成回答…"
                          : "Synthesizing context and streaming response…"
                        : previewAnswer?.text}
                    </p>

                    {previewAnswer?.sources && !streaming ? (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {previewAnswer.sources.map((src) => (
                          <span
                            key={src}
                            style={{
                              backgroundColor: "var(--oai-bg-surface)",
                              fontFamily: "var(--oai-font-mono)",
                            }}
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] text-[var(--oai-ink-secondary)]"
                          >
                            <OaiIcon icon={Globe} size="xs" />
                            <span>{src}</span>
                          </span>
                        ))}
                      </div>
                    ) : null}

                    {previewAnswer?.canvasSnippet && !streaming ? (
                      <div
                        style={{
                          backgroundColor: "var(--oai-bg-code)",
                          borderColor: "var(--oai-border)",
                          borderRadius: "var(--oai-radius-md)",
                        }}
                        className="overflow-x-auto border p-3.5"
                      >
                        <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-[var(--oai-ink-secondary)]">
                          <span>Canvas · stream-parser.ts</span>
                          <span style={{ fontFamily: "var(--oai-font-mono)" }}>TypeScript</span>
                        </div>
                        <pre
                          style={{ fontFamily: "var(--oai-font-mono)" }}
                          className="text-xs leading-relaxed text-[var(--oai-ink)]"
                        >
                          {previewAnswer.canvasSnippet}
                        </pre>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {/* Authentic OpenAI Editorial Research & Release Index (No Generic 3-Pillar Cards) */}
          <section className="mt-12 border-t border-[var(--oai-border)] pt-7">
            <div className="mb-3 flex items-center justify-between text-xs font-medium text-[var(--oai-ink-secondary)]">
              <span>{isZh ? "最新研究与平台发布" : "Latest research & releases"}</span>
              <span style={{ fontFamily: "var(--oai-font-mono)" }} className="oai-tabular">
                {activeModel.contextWindow} · {activeModel.id}
              </span>
            </div>
            <div className="divide-y divide-[var(--oai-border)]">
              {RESEARCH_DISPATCHES.map((post) => (
                <button
                  key={post.title.en}
                  type="button"
                  onClick={() => runPrompt(post.title[locale], "research")}
                  className="oai-control group flex w-full cursor-pointer flex-col gap-1.5 py-3.5 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="w-16 shrink-0 text-[11px] font-medium text-[var(--oai-ink-secondary)]">
                      {post.category[locale]}
                    </span>
                    <span className="truncate text-sm font-medium text-[var(--oai-ink)] group-hover:underline">
                      {post.title[locale]}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-[11px] text-[var(--oai-ink-secondary)]">
                    <span style={{ fontFamily: "var(--oai-font-mono)" }} className="oai-tabular">
                      {post.date} · {post.readTime}
                    </span>
                    <OaiIcon icon={ArrowUpRight} size="xs" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        </main>

        {/* Whisper-quiet Disclaimer Footer */}
        <footer className="px-4 py-3 text-center text-[11px] text-[var(--oai-ink-secondary)] sm:px-6">
          {isZh
            ? "Veritas 可能会出现偏差，重要技术方案请核对原始文档与测试结果。"
            : "Veritas can make mistakes. Verify critical architectural specs and benchmark results."}
        </footer>
      </div>
    </div>
  );
}
