import { Code2, Cpu, Send, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import { HeroButton, HeroCard, HeroChip, HeroTabs, LuminaPrismMark } from "../primitives";

type ModelRoute = "orchid-pro" | "cobalt-flash" | "edge-mini";
type InspectorView = "json" | "headers";

interface TraceMessage {
  id: string;
  role: "user" | "assistant";
  content: { zh: string; en: string };
  model: ModelRoute;
  latencyMs: number;
  tokens: number;
  cacheHit?: boolean;
}

const INITIAL_STREAM: TraceMessage[] = [
  {
    id: "msg-1",
    role: "user",
    content: {
      zh: "为亚太区边缘 API 配置自动故障转移：优先 hkg1，当 P95 超过 40ms 时平滑切流至 sin1。",
      en: "Configure APAC edge failover: prefer hkg1 and smoothly shift traffic to sin1 whenever P95 exceeds 40ms.",
    },
    model: "orchid-pro",
    latencyMs: 12,
    tokens: 34,
  },
  {
    id: "msg-2",
    role: "assistant",
    content: {
      zh: "已生成兰紫语义路由规则：主区域锁定 hkg1（权重 85%），健康探针每 3 秒检测一次，P95 > 40ms 连续 2 次触发原子切换至 sin1，同时保持 TLS 会话复用与语义缓存命中。",
      en: "Generated Orchid routing policy: primary pinned to hkg1 (85% weight) with 3s probes; two consecutive P95 > 40ms readings atomically shift traffic to sin1 while preserving TLS session resumption.",
    },
    model: "orchid-pro",
    latencyMs: 142,
    tokens: 118,
    cacheHit: true,
  },
];

export default function HeroUIContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [model, setModel] = React.useState<ModelRoute>("orchid-pro");
  const [inspectorTab, setInspectorTab] = React.useState<InspectorView>("json");
  const [messages, setMessages] = React.useState<TraceMessage[]>(INITIAL_STREAM);
  const [draft, setDraft] = React.useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const estLatency = model === "edge-mini" ? 48 : model === "cobalt-flash" ? 96 : 154;
    const nextUser: TraceMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: { zh: text, en: text },
      model,
      latencyMs: 9,
      tokens: Math.max(12, Math.round(text.length * 0.8)),
    };
    const nextBot: TraceMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      content: {
        zh: `已通过 ${model} 路由验证该策略，边缘配置快照已校验延迟与配额护栏并准备就绪。`,
        en: `Validated policy via ${model} route. Edge config snapshot passed latency & budget guards and is ready to stage.`,
      },
      model,
      latencyMs: estLatency,
      tokens: 74,
      cacheHit: model !== "orchid-pro",
    };
    setMessages((prev) => [...prev, nextUser, nextBot]);
    setDraft("");
  };

  const latest = messages[messages.length - 1];

  return (
    <div
      style={{
        backgroundColor: "var(--hru-bg-canvas)",
        color: "var(--hru-ink)",
        fontFamily: "var(--hru-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Frosted Header */}
      <header className="hru-glass border-b px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <LuminaPrismMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "AI 网关流式对话与链路调试台" : "AI Gateway Prompt & Trace Studio"}
              </h1>
              <p className="text-xs text-[var(--hru-ink-muted)]">
                {isZh
                  ? "实时切换路由模型胶囊，透视毛玻璃延迟芯片与 OpenTelemetry 快照"
                  : "Swap routing model pills live while inspecting frosted latency chips and OTel spans"}
              </p>
            </div>
          </div>

          <HeroTabs
            ariaLabel={isZh ? "模型路由选择" : "Model Route Selector"}
            value={model}
            onChange={setModel}
            items={[
              { id: "orchid-pro", label: "Orchid Pro", badge: "154ms" },
              { id: "cobalt-flash", label: "Cobalt Flash", badge: "96ms" },
              { id: "edge-mini", label: "Edge Mini", badge: "48ms" },
            ]}
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Interactive Prompt Stream */}
          <HeroCard className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-7">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hru-border)] pb-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--hru-ink)]">
                  <Sparkles size={14} style={{ color: "var(--hru-orchid-ink)" }} />
                  <span>{isZh ? "实时网关会话流" : "Live Gateway Stream"}</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <HeroChip variant="glass" tone="secondary" pulse>
                    {model}
                  </HeroChip>
                  <HeroChip variant="glass" tone="success">
                    {latest.latencyMs} ms
                  </HeroChip>
                </div>
              </div>

              <div className="space-y-3">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    style={{
                      backgroundColor:
                        m.role === "user" ? "var(--hru-primary-soft)" : "var(--hru-content-2)",
                      borderColor:
                        m.role === "user" ? "var(--hru-primary-border)" : "var(--hru-border)",
                      borderRadius: "var(--hru-radius-md)",
                    }}
                    className="hru-fade-up space-y-2 border p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        style={{
                          color:
                            m.role === "user"
                              ? "var(--hru-primary-ink-soft)"
                              : "var(--hru-orchid-ink)",
                        }}
                        className="text-[11px] font-semibold uppercase"
                      >
                        {m.role === "user"
                          ? isZh
                            ? "开发者指令"
                            : "Developer Prompt"
                          : `Lumina · ${m.model}`}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {m.cacheHit ? (
                          <HeroChip variant="flat" tone="success">
                            {isZh ? "语义缓存命中" : "Cache Hit"}
                          </HeroChip>
                        ) : null}
                        <span
                          style={{ fontFamily: "var(--hru-font-mono)" }}
                          className="hru-tabular text-[11px] text-[var(--hru-ink-muted)]"
                        >
                          {m.tokens} tok · {m.latencyMs}ms
                        </span>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--hru-ink)] sm:text-sm">
                      {m.content[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {(isZh
                ? [
                    "为东京节点开启 20% 灰度分流",
                    "将语义缓存 TTL 调整为 300 秒",
                    "当 sin1 P95 > 45ms 时切换至 hkg1",
                  ]
                : [
                    "Enable 20% canary split on nrt1",
                    "Set semantic cache TTL to 300s",
                    "Fail over sin1 to hkg1 if P95 > 45ms",
                  ]
              ).map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => setDraft(prompt)}
                  style={{
                    backgroundColor: "var(--hru-content-2)",
                    borderColor: "var(--hru-border)",
                    color: "var(--hru-ink-secondary)",
                    borderRadius: "var(--hru-radius-pill)",
                  }}
                  className="hru-ctrl hru-focus cursor-pointer border px-2.5 py-1 text-[11px] hover:border-[var(--hru-border-strong)] hover:text-[var(--hru-ink)]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form onSubmit={handleSend} className="mt-2.5 flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label={isZh ? "输入路由策略或提示词" : "Enter routing policy or prompt"}
                placeholder={
                  isZh
                    ? "输入网关路由指令（例如：为东京节点开启 20% 灰度）..."
                    : "Type a gateway prompt (e.g., enable 20% canary on nrt1)..."
                }
                style={{
                  backgroundColor: "var(--hru-content-2)",
                  color: "var(--hru-ink)",
                  borderColor: "var(--hru-border-strong)",
                  borderRadius: "var(--hru-radius-md)",
                }}
                className="hru-ctrl hru-focus min-w-0 flex-1 border px-3.5 py-2 text-xs placeholder:text-[var(--hru-ink-muted)] sm:text-sm"
              />
              <HeroButton type="submit" variant="shadow" color="primary" size="md">
                <Send size={13} />
                <span>{isZh ? "发送调试" : "Run Trace"}</span>
              </HeroButton>
            </form>
          </HeroCard>

          {/* Right Trace & Payload Inspector */}
          <HeroCard className="space-y-4 p-4 sm:p-5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Terminal size={15} style={{ color: "var(--hru-primary-ink)" }} />
                <span>{isZh ? "链路透视面板" : "Trace Inspector"}</span>
              </h2>
              <HeroTabs
                ariaLabel={isZh ? "透视视图" : "Inspector View"}
                value={inspectorTab}
                onChange={setInspectorTab}
                items={[
                  { id: "json", label: "JSON Span" },
                  { id: "headers", label: isZh ? "响应头" : "Headers" },
                ]}
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: isZh ? "路由模型" : "Route", val: model },
                { label: isZh ? "端到端延迟" : "TTFT", val: `${latest.latencyMs}ms` },
                { label: isZh ? "总 Token" : "Tokens", val: String(latest.tokens) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    backgroundColor: "var(--hru-content-2)",
                    borderRadius: "var(--hru-radius-md)",
                  }}
                  className="p-2.5"
                >
                  <div className="text-[11px] text-[var(--hru-ink-muted)]">{stat.label}</div>
                  <div
                    style={{ fontFamily: "var(--hru-font-mono)" }}
                    className="hru-tabular mt-0.5 truncate text-xs font-bold text-[var(--hru-ink)]"
                  >
                    {stat.val}
                  </div>
                </div>
              ))}
            </div>

            <pre
              style={{
                backgroundColor: "var(--hru-content-2)",
                borderColor: "var(--hru-border)",
                borderRadius: "var(--hru-radius-md)",
                fontFamily: "var(--hru-font-mono)",
              }}
              className="overflow-x-auto border p-3.5 text-[11.5px] leading-relaxed text-[var(--hru-ink-secondary)]"
            >
              {inspectorTab === "json"
                ? JSON.stringify(
                    {
                      trace_id: "tr_01j9hru82x",
                      route: model,
                      pop: "hkg1",
                      fallback: "sin1",
                      ttft_ms: latest.latencyMs,
                      tokens: latest.tokens,
                      semantic_cache: Boolean(latest.cacheHit),
                    },
                    null,
                    2
                  )
                : [
                    "x-lumina-pop: hkg1-edge-04",
                    `x-lumina-route: ${model}`,
                    `x-lumina-cache: ${latest.cacheHit ? "HIT" : "MISS"}`,
                    "x-ratelimit-remaining: 9420",
                    "strict-transport-security: max-age=63072000",
                  ].join("\n")}
            </pre>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hru-border)] pt-3 text-xs text-[var(--hru-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Cpu size={13} />
                <span>{isZh ? "采样率 100% · OTLP/gRPC" : "100% Sampling · OTLP/gRPC"}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[var(--hru-primary-ink)]">
                <Code2 size={13} />
                <span>{messages.length} spans</span>
              </span>
            </div>
          </HeroCard>
        </div>
      </main>
    </div>
  );
}
