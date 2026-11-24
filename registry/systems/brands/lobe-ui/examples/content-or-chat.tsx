import {
  Bot,
  PanelRightClose,
  PanelRightOpen,
  Send,
  SlidersHorizontal,
  Sparkles,
  User,
} from "lucide-react";
import * as React from "react";
import {
  LobeBadge,
  LobeButton,
  LobeCard,
  LobeIcon,
  LobeSwitch,
  LobeTokenMeter,
  LobeToolAccordion,
  PRISM_MODELS,
  PrismChatMark,
} from "../primitives";

interface ChatToolTrace {
  name: string;
  latencyMs: number;
  status: "success" | "running" | "error";
  argsJson: string;
  resultJson: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: { zh: string; en: string };
  tokens: number;
  model?: string;
  tools?: ChatToolTrace[];
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m-1",
    role: "user",
    content: {
      zh: "请核查我们欧洲节点在过去 15 分钟内的流式推理 P99 延迟，并给出是否需要切流至 Vesper 3 Mini 的建议。",
      en: "Check our EU edge streaming P99 latency over the last 15 minutes and advise whether to route fallback traffic to Vesper 3 Mini.",
    },
    tokens: 1840,
  },
  {
    id: "m-2",
    role: "assistant",
    model: "prism-4.5-pro",
    content: {
      zh: "已完成指标拉取与路由仿真：`eu-central-1` 在 14:10–14:25 期间 P99 升至 1,420ms（高于 SLA 阈值 900ms），主要由长上下文预填充排队引发。建议将非推理型摘要请求按 35% 权重分流至 `vesper-3-mini`，预计可立刻将 P99 压回 520ms 以内。",
      en: "Telemetry check complete: `eu-central-1` P99 rose to 1,420ms between 14:10 and 14:25 (exceeding our 900ms SLA) due to long-context prefill queueing. Routing 35% of non-reasoning summary traffic to `vesper-3-mini` brings P99 back under 520ms immediately.",
    },
    tokens: 14680,
    tools: [
      {
        name: "telemetry.query_latency",
        latencyMs: 128,
        status: "success",
        argsJson: `{\n  "region": "eu-central-1",\n  "window": "15m",\n  "percentiles": ["p50", "p95", "p99"]\n}`,
        resultJson: `{\n  "p50_ms": 340,\n  "p95_ms": 880,\n  "p99_ms": 1420,\n  "queueDepth": 19\n}`,
      },
      {
        name: "router.simulate_split",
        latencyMs: 94,
        status: "success",
        argsJson: `{\n  "primary": "prism-4.5-pro",\n  "fallback": "vesper-3-mini",\n  "splitRatio": 0.35\n}`,
        resultJson: `{\n  "projected_p99_ms": 512,\n  "qualityDelta": "-0.3%",\n  "recommended": true\n}`,
      },
    ],
  },
];

export default function LobeChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [messages, setMessages] = React.useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = React.useState("");
  const [sending, setSending] = React.useState(false);

  // Collapsible Model / Temperature Inspector state
  const [inspectorOpen, setInspectorOpen] = React.useState(true);
  const [modelId, setModelId] = React.useState(PRISM_MODELS[0].id);
  const [temperature, setTemperature] = React.useState(0.35);
  const [topP, setTopP] = React.useState(0.9);
  const [toolCalling, setToolCalling] = React.useState(true);

  const activeModel = PRISM_MODELS.find((m) => m.id === modelId) ?? PRISM_MODELS[0];
  const totalUsedTokens = messages.reduce((sum, m) => sum + m.tokens, 6400);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || sending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: { zh: text, en: text },
      tokens: Math.max(420, text.length * 14),
    };
    setMessages((prev) => [...prev, userMsg]);
    setDraft("");
    setSending(true);

    window.setTimeout(() => {
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        model: activeModel.id,
        content: {
          zh: `已按 ${activeModel.label}（temp=${temperature.toFixed(2)}, top_p=${topP.toFixed(2)}）生成响应：针对“${text}”，建议先启用工具沙盒校验，再将结果写入会话记忆缓存。`,
          en: `Generated via ${activeModel.label} (temp=${temperature.toFixed(2)}, top_p=${topP.toFixed(2)}): for "${text}", run the sandbox verifier first before committing the output into session memory.`,
        },
        tokens: 2450,
        tools: toolCalling
          ? [
              {
                name: "prism.policy_check",
                latencyMs: 86,
                status: "success",
                argsJson: `{\n  "model": "${activeModel.id}",\n  "temperature": ${temperature.toFixed(2)}\n}`,
                resultJson: `{\n  "safe": true,\n  "estimatedCostUsd": 0.0042\n}`,
              },
            ]
          : undefined,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setSending(false);
    }, 360);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lbe-bg-canvas)",
        color: "var(--lbe-ink)",
        fontFamily: "var(--lbe-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top Workspace Header */}
        <header
          style={{
            backgroundColor: "var(--lbe-bg-panel)",
            border: "1px solid var(--lbe-border)",
            borderRadius: "var(--lbe-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <PrismChatMark className="h-6 w-6" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-sm font-semibold">
                  {isZh ? "EU 边缘延迟分流诊断" : "EU Edge Latency Routing Triage"}
                </h1>
                <LobeBadge tone="neutral">{activeModel.label}</LobeBadge>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
              className="lbe-tabular hidden text-[11px] sm:inline"
            >
              temp {temperature.toFixed(2)} · top_p {topP.toFixed(2)}
            </span>
            <LobeButton
              variant="secondary"
              size="sm"
              onClick={() => setInspectorOpen((v) => !v)}
              aria-expanded={inspectorOpen}
            >
              <LobeIcon icon={inspectorOpen ? PanelRightClose : PanelRightOpen} size="xs" />
              <span>
                {inspectorOpen
                  ? isZh
                    ? "收起检视器"
                    : "Hide Inspector"
                  : isZh
                    ? "模型参数"
                    : "Inspector"}
              </span>
            </LobeButton>
          </div>
        </header>

        {/* Main Chat + Collapsible Inspector Grid */}
        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Conversation Thread */}
          <div
            className={`min-w-0 space-y-4 ${inspectorOpen ? "lg:col-span-8" : "lg:col-span-12"}`}
          >
            <LobeCard surface="panel" className="space-y-4 p-4 sm:p-5">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <article
                    key={msg.id}
                    className={`lbe-msg-enter flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                  >
                    <div
                      style={{
                        backgroundColor: isUser ? "var(--lbe-primary)" : "var(--lbe-bg-subtle)",
                        color: isUser ? "var(--lbe-ink-on-primary)" : "var(--lbe-ink)",
                        border: "1px solid var(--lbe-border)",
                        borderRadius: "var(--lbe-radius-sm)",
                      }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center"
                    >
                      <LobeIcon icon={isUser ? User : Bot} size="xs" />
                    </div>

                    <div
                      className={`min-w-0 flex-1 space-y-2.5 ${isUser ? "items-end text-right" : ""}`}
                    >
                      <div
                        className={`flex flex-wrap items-center gap-2 text-[11px] ${
                          isUser ? "justify-end" : "justify-start"
                        }`}
                      >
                        <span className="font-medium">
                          {isUser ? (isZh ? "开发者" : "Engineer") : (msg.model ?? activeModel.id)}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--lbe-font-mono)",
                            color: "var(--lbe-ink-muted)",
                          }}
                          className="lbe-tabular text-[10px]"
                        >
                          {msg.tokens.toLocaleString()} tok
                        </span>
                      </div>

                      {msg.tools && msg.tools.length > 0 ? (
                        <div className="space-y-2 text-left">
                          {msg.tools.map((tool) => (
                            <LobeToolAccordion
                              key={tool.name}
                              name={tool.name}
                              latencyMs={tool.latencyMs}
                              status={tool.status}
                              argsJson={tool.argsJson}
                              resultJson={tool.resultJson}
                              locale={locale}
                            />
                          ))}
                        </div>
                      ) : null}

                      <div
                        style={{
                          backgroundColor: isUser ? "var(--lbe-bg-subtle)" : "var(--lbe-bg-card)",
                          border: "1px solid var(--lbe-border)",
                          borderRadius: "var(--lbe-radius-md)",
                        }}
                        className="inline-block max-w-full px-4 py-3 text-left text-xs leading-relaxed sm:text-[13px]"
                      >
                        {msg.content[locale]}
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* Composer Dock */}
              <form
                onSubmit={handleSend}
                style={{
                  backgroundColor: "var(--lbe-bg-card)",
                  border: "1px solid var(--lbe-border-strong)",
                  borderRadius: "var(--lbe-radius-md)",
                }}
                className="lbe-input-shell space-y-3 p-3"
              >
                <textarea
                  rows={2}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh
                      ? "输入指令或追问工具结果…（Enter 提交）"
                      : "Ask a follow-up or invoke a tool…"
                  }
                  style={{ color: "var(--lbe-ink)" }}
                  className="w-full resize-none bg-transparent text-xs outline-none placeholder:text-[var(--lbe-ink-muted)] sm:text-[13px]"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        isZh ? "生成切流配置 YAML" : "Generate split YAML",
                        isZh ? "估算月度 Token 成本" : "Estimate token cost",
                      ] as const
                    ).map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setDraft(chip)}
                        style={{
                          backgroundColor: "var(--lbe-bg-subtle)",
                          border: "1px solid var(--lbe-border)",
                          color: "var(--lbe-ink-secondary)",
                          borderRadius: "var(--lbe-radius-pill)",
                        }}
                        className="lbe-btn-motion lbe-focus-ring cursor-pointer px-2.5 py-1 text-[11px]"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                  <LobeButton type="submit" variant="primary" size="sm" loading={sending}>
                    <LobeIcon icon={Send} size="xs" />
                    <span>{isZh ? "发送" : "Send"}</span>
                  </LobeButton>
                </div>
              </form>
            </LobeCard>
          </div>

          {/* Collapsible Model & Temperature Inspector */}
          {inspectorOpen ? (
            <LobeCard surface="panel" className="lbe-msg-enter min-w-0 space-y-4 p-4 lg:col-span-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  <LobeIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "模型与采样检视器" : "Model Inspector"}</span>
                </div>
                <LobeBadge tone="info">Live</LobeBadge>
              </div>

              {/* Model Selector */}
              <div className="space-y-1.5">
                <label
                  htmlFor="lbe-chat-model"
                  style={{ color: "var(--lbe-ink-muted)" }}
                  className="block text-[11px]"
                >
                  {isZh ? "推理模型" : "Active Model"}
                </label>
                <select
                  id="lbe-chat-model"
                  value={modelId}
                  onChange={(e) => setModelId(e.target.value)}
                  style={{
                    backgroundColor: "var(--lbe-bg-card)",
                    border: "1px solid var(--lbe-border-strong)",
                    color: "var(--lbe-ink)",
                    borderRadius: "var(--lbe-radius-sm)",
                  }}
                  className="lbe-focus-ring w-full px-3 py-2 text-xs outline-none"
                >
                  {PRISM_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label} · {m.tier[locale]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Temperature Slider */}
              <div className="lbe-tabular space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="lbe-temp" style={{ color: "var(--lbe-ink-secondary)" }}>
                    {isZh ? "随机性 (Temperature)" : "Temperature"}
                  </label>
                  <span style={{ fontFamily: "var(--lbe-font-mono)" }}>
                    {temperature.toFixed(2)}
                  </span>
                </div>
                <input
                  id="lbe-temp"
                  type="range"
                  min={0}
                  max={1.2}
                  step={0.05}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full accent-[var(--lbe-primary)]"
                />
              </div>

              {/* Top-P Slider */}
              <div className="lbe-tabular space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="lbe-topp" style={{ color: "var(--lbe-ink-secondary)" }}>
                    Top-P
                  </label>
                  <span style={{ fontFamily: "var(--lbe-font-mono)" }}>{topP.toFixed(2)}</span>
                </div>
                <input
                  id="lbe-topp"
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={topP}
                  onChange={(e) => setTopP(Number(e.target.value))}
                  className="w-full accent-[var(--lbe-primary)]"
                />
              </div>

              {/* Tool Calling Toggle */}
              <div
                style={{
                  backgroundColor: "var(--lbe-bg-card)",
                  border: "1px solid var(--lbe-border)",
                  borderRadius: "var(--lbe-radius-sm)",
                }}
                className="flex items-center justify-between gap-2 p-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-medium">{isZh ? "自动工具调用" : "Auto Tool Calls"}</div>
                  <div style={{ color: "var(--lbe-ink-muted)" }} className="text-[11px]">
                    {isZh ? "允许模型展开 JSON 轨迹" : "Attach collapsible JSON traces"}
                  </div>
                </div>
                <LobeSwitch
                  checked={toolCalling}
                  onCheckedChange={setToolCalling}
                  label={isZh ? "自动工具调用" : "Auto Tool Calls"}
                />
              </div>

              {/* Token Usage Meter */}
              <LobeTokenMeter
                used={totalUsedTokens}
                limit={activeModel.contextWindow}
                inputTokens={Math.round(totalUsedTokens * 0.74)}
                outputTokens={Math.round(totalUsedTokens * 0.26)}
                locale={locale}
              />

              <div
                style={{ color: "var(--lbe-ink-muted)" }}
                className="flex items-center gap-1.5 text-[11px]"
              >
                <LobeIcon icon={Sparkles} size="xs" />
                <span>
                  {isZh
                    ? "参数变更会立即作用于下一轮流式生成。"
                    : "Changes apply immediately to the next streamed turn."}
                </span>
              </div>
            </LobeCard>
          ) : null}
        </div>
      </div>
    </div>
  );
}
