import {
  ArrowRight,
  ChevronDown,
  Code2,
  FileText,
  Globe,
  Paperclip,
  Sparkles,
  Wand2,
} from "lucide-react";
import * as React from "react";
import {
  OAI_MODELS,
  OaiBadge,
  OaiButton,
  OaiCard,
  OaiHealthDot,
  OaiIcon,
  type OaiModelSpec,
  OaiSendButton,
  VeritasMark,
} from "../primitives";

export default function OpenAILandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [prompt, setPrompt] = React.useState("");
  const [modelId, setModelId] = React.useState<OaiModelSpec["id"]>("veritas-4.5");
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [streaming, setStreaming] = React.useState(false);
  const [previewAnswer, setPreviewAnswer] = React.useState<string | null>(null);

  const activeModel = OAI_MODELS.find((m) => m.id === modelId) ?? OAI_MODELS[0];

  const starterPills = [
    {
      icon: Code2,
      label: isZh ? "重构异步流式解析器" : "Refactor an async stream parser",
      prompt: isZh
        ? "帮我把这段 SSE 文本流解析器改写为支持 AbortSignal 的 TypeScript 异步生成器。"
        : "Rewrite this SSE stream parser as a clean TypeScript async generator with AbortSignal support.",
    },
    {
      icon: FileText,
      label: isZh ? "提炼季度技术评审纪要" : "Distill an RFC into executive notes",
      prompt: isZh
        ? "将这份 12 页数据库迁移 RFC 浓缩为 3 条关键风险与 1 份回滚清单。"
        : "Condense this 12-page database migration RFC into 3 primary risks and a rollback checklist.",
    },
    {
      icon: Globe,
      label: isZh ? "润色双语产品发布说明" : "Polish bilingual release notes",
      prompt: isZh
        ? "以克制、清晰、无营销浮夸的语气撰写 Veritas 4.5 API 上线公告。"
        : "Draft calm, concise, jargon-free release notes for the Veritas 4.5 streaming API.",
    },
    {
      icon: Wand2,
      label: isZh ? "设计结构化 JSON Schema" : "Design a strict JSON schema",
      prompt: isZh
        ? "为客服工单自动分类接口生成一个严格 JSON Schema 及 2 条边界用例。"
        : "Generate a strict JSON Schema and 2 edge-case fixtures for support ticket triage.",
    },
  ];

  const capabilities = [
    {
      title: isZh ? "宽栏流式思考" : "Bubble-Free Reasoning",
      metric: "24 tok/s",
      desc: isZh
        ? "摒弃厚重卡片与装饰色块，让复杂推理、公式与代码在极净画布上自然铺展。"
        : "Stripped of decorative chrome so long-form synthesis, lists, and fenced code stay effortless to read.",
    },
    {
      title: isZh ? "统一模型路由" : "Unified Model Switching",
      metric: "128K–200K",
      desc: isZh
        ? "同一输入舱内按需切换旗舰写作、深度推理与亚秒级轻量模型，保留完整上下文。"
        : "Switch seamlessly between flagship synthesis, deep reasoning, and sub-second mini models in one thread.",
    },
    {
      title: isZh ? "企业级数据边界" : "Zero-Noise Privacy",
      metric: "ZDR · SOC2",
      desc: isZh
        ? "默认关闭 API 训练回流，支持细粒度密钥限额与实时端点健康监测。"
        : "API payloads never train foundation models by default, backed by granular key scopes and live telemetry.",
    },
  ];

  const handleSubmit = (overridePrompt?: string) => {
    const text = (overridePrompt ?? prompt).trim();
    if (!text) return;
    setPrompt(text);
    setStreaming(true);
    setPreviewAnswer(null);
    window.setTimeout(() => {
      setStreaming(false);
      setPreviewAnswer(
        isZh
          ? `已路由至 ${activeModel.label}（首字延迟 ${activeModel.latencyMs}ms）：建议将任务拆分为「输入契约校验 → 可中断流式消费 → 幂等重试」三段，并在客户端保持纯单色状态指示以减少认知干扰。`
          : `Routed to ${activeModel.label} (TTFT ${activeModel.latencyMs}ms): Structure the workflow into three quiet stages — schema validation, AbortSignal-safe streaming, and idempotent retries — keeping UI feedback purely typographic.`
      );
    }, 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--oai-bg-canvas)",
        color: "var(--oai-ink)",
        fontFamily: "var(--oai-font-sans)",
      }}
      className="flex min-h-full w-full flex-col justify-between overflow-x-hidden"
    >
      {/* Ultra-minimal Header */}
      <header className="border-b border-[var(--oai-border)] px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="inline-flex items-center gap-2">
              <VeritasMark className="h-6 w-6 text-[var(--oai-ink)]" />
              <span className="text-sm font-semibold tracking-[-0.02em]">
                {isZh ? "清朗智能 Veritas" : "Veritas AI"}
              </span>
            </div>

            {/* Model Switcher Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                className="oai-control inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--oai-bg-surface)] px-3 py-1 text-xs font-medium text-[var(--oai-ink)] hover:bg-[var(--oai-bg-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)]"
              >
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
                        backgroundColor: m.id === modelId ? "var(--oai-bg-surface)" : "transparent",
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

          <div className="flex shrink-0 items-center gap-2.5">
            <div className="hidden sm:block">
              <OaiHealthDot status="healthy" label={isZh ? "所有 API 正常" : "API Operational"} />
            </div>
            <OaiButton variant="ghost" size="sm" className="hidden sm:inline-flex">
              {isZh ? "API 文档" : "API Docs"}
            </OaiButton>
            <OaiButton variant="primary" size="sm">
              {isZh ? "登录" : "Log in"}
            </OaiButton>
          </div>
        </div>
      </header>

      {/* Center Airy Composer Stage */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16">
        <div className="space-y-7 text-center">
          <div className="space-y-3">
            <div className="flex justify-center">
              <OaiBadge tone="neutral">
                <OaiIcon icon={Sparkles} size="xs" />
                <span>
                  {isZh
                    ? `${activeModel.label} · ${activeModel.contextWindow} 上下文`
                    : `${activeModel.label} · ${activeModel.contextWindow} Context`}
                </span>
              </OaiBadge>
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              {isZh ? "今天想一起推进什么？" : "What can I help with?"}
            </h1>
            <p className="mx-auto max-w-lg text-sm leading-relaxed text-[var(--oai-ink-secondary)]">
              {isZh
                ? "极净无干扰的对话与推理工作空间。提出问题、贴入代码，或直接从下方快捷提示开始。"
                : "An airy, distraction-free workspace for writing, reasoning, and code synthesis."}
            </p>
          </div>

          {/* Signature 24px Floating Composer Capsule */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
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
                  handleSubmit();
                }
              }}
              aria-label={isZh ? "输入你的问题" : "Ask anything"}
              placeholder={
                isZh
                  ? "向 Veritas 提问、粘贴代码或分析文档…"
                  : "Ask anything, paste code, or draft a spec…"
              }
              className="w-full resize-none bg-transparent px-2.5 pt-1 text-[15px] leading-relaxed text-[var(--oai-ink)] outline-none placeholder:text-[var(--oai-ink-muted)]"
            />
            <div className="mt-2 flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={isZh ? "添加附件" : "Attach context"}
                  className="oai-control inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-hover)] hover:text-[var(--oai-ink)]"
                >
                  <OaiIcon icon={Paperclip} size="sm" />
                </button>
                <span
                  style={{ fontFamily: "var(--oai-font-mono)" }}
                  className="oai-tabular hidden text-[11px] text-[var(--oai-ink-muted)] sm:inline"
                >
                  {activeModel.id} · ~{activeModel.latencyMs}ms
                </span>
              </div>
              <OaiSendButton
                streaming={streaming}
                disabled={prompt.trim().length === 0}
                onClick={() => (streaming ? setStreaming(false) : handleSubmit())}
                ariaLabel={
                  streaming ? (isZh ? "停止生成" : "Stop generating") : isZh ? "发送" : "Send"
                }
              />
            </div>
          </form>

          {/* Starter Prompt Pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {starterPills.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSubmit(item.prompt)}
                style={{
                  backgroundColor: "var(--oai-bg-elevated)",
                  borderColor: "var(--oai-border-strong)",
                }}
                className="oai-control inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-surface)] hover:text-[var(--oai-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)]"
              >
                <OaiIcon icon={item.icon} size="xs" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Instant Bubble-Free Answer Preview */}
          {streaming || previewAnswer ? (
            <div className="oai-msg-in mx-auto max-w-2xl border-t border-[var(--oai-border)] pt-6 text-left">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--oai-border-strong)] bg-[var(--oai-bg-elevated)]">
                  <VeritasMark className="h-4 w-4 text-[var(--oai-ink)]" />
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--oai-ink-secondary)]">
                    <span>{activeModel.label}</span>
                    {streaming ? (
                      <span className="oai-stream-dot h-2 w-2 rounded-full bg-[var(--oai-ink)]" />
                    ) : (
                      <OaiHealthDot status="healthy" pulse={false} label="Done" />
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--oai-ink)]">
                    {streaming
                      ? isZh
                        ? "正在整理上下文并流式生成回答…"
                        : "Synthesizing context and streaming response…"
                      : previewAnswer}
                  </p>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Quiet 3-Column Capability Summary */}
        <section className="mt-14 grid gap-4 border-t border-[var(--oai-border)] pt-10 md:grid-cols-3">
          {capabilities.map((cap) => (
            <OaiCard key={cap.title} subtle className="min-w-0 space-y-2 p-4 text-left">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-semibold text-[var(--oai-ink)]">{cap.title}</h2>
                <span
                  style={{ fontFamily: "var(--oai-font-mono)" }}
                  className="oai-tabular text-[10px] font-medium text-[var(--oai-ink-muted)]"
                >
                  {cap.metric}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--oai-ink-secondary)]">{cap.desc}</p>
            </OaiCard>
          ))}
        </section>
      </main>

      {/* Whisper-quiet Footer */}
      <footer className="border-t border-[var(--oai-border)] px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs text-[var(--oai-ink-muted)]">
          <div className="inline-flex items-center gap-2">
            <OaiHealthDot
              status="healthy"
              label={isZh ? "推理集群 US/EU/AP 延迟 148ms" : "Inference clusters US/EU/AP · 148ms"}
            />
          </div>
          <div className="inline-flex items-center gap-1.5 font-medium text-[var(--oai-ink-secondary)]">
            <span>{isZh ? "前往 API 令牌演练台" : "Open API Token Playground"}</span>
            <OaiIcon icon={ArrowRight} size="xs" />
          </div>
        </div>
      </footer>
    </div>
  );
}
