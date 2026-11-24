import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Cpu,
  MessageSquare,
  PanelRight,
  SlidersHorizontal,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  LobeBadge,
  LobeButton,
  LobeCard,
  LobeIcon,
  LobeTokenMeter,
  PRISM_MODELS,
  PrismChatMark,
} from "../primitives";

const SAMPLE_PROMPTS = [
  {
    id: "rfc",
    title: { zh: "架构 RFC 评审", en: "Architecture RFC Review" },
    prompt: {
      zh: "检查分布式事件总线的幂等键设计，并列出 3 个边界风险。",
      en: "Audit our distributed event bus idempotency key design and surface 3 edge risks.",
    },
    reply: {
      zh: "已检索 4 份内部设计文档：建议将幂等键从 24h TTL 调整为分区级去重窗口，并在重试头中携带单调递增序列号。",
      en: "Retrieved 4 RFC specs: shift idempotency TTL from 24h to a partition-scoped dedupe window and attach monotonic retry sequence headers.",
    },
    tokens: 18420,
    ttft: "210 ms",
  },
  {
    id: "sql",
    title: { zh: "SQL 索引优化", en: "SQL Index Tuning" },
    prompt: {
      zh: "为什么订单按 tenant_id + created_at 倒序分页会触发回表？",
      en: "Why does tenant_id + created_at DESC pagination still trigger heap fetches?",
    },
    reply: {
      zh: "当前复合索引未包含 status 过滤列；新增 COVERING INCLUDE (status, total_cents) 后可将 P99 耗时从 410ms 降至 18ms。",
      en: "The composite index omits status; adding INCLUDE (status, total_cents) enables index-only scans and drops P99 latency from 410ms to 18ms.",
    },
    tokens: 9640,
    ttft: "145 ms",
  },
  {
    id: "i18n",
    title: { zh: "双语文档校译", en: "Bilingual Spec Polish" },
    prompt: {
      zh: "将这段流式代理 SDK 文档润色为简洁克制的中英双语发布说明。",
      en: "Refine this streaming agent SDK changelog into concise English and Chinese release notes.",
    },
    reply: {
      zh: "已完成术语统一：保留 `ToolCallStream` 与 `AbortSignal` 原标识，将长复合句拆分为 3 条可扫描条目。",
      en: "Terminology aligned: kept `ToolCallStream` and `AbortSignal` identifiers verbatim and distilled prose into 3 scannable release bullets.",
    },
    tokens: 6120,
    ttft: "162 ms",
  },
];

export default function LobeLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedModelId, setSelectedModelId] = React.useState(PRISM_MODELS[0].id);
  const [promptIdx, setPromptIdx] = React.useState(0);
  const [showcaseTab, setShowcaseTab] = React.useState<"highlighter" | "panel" | "modeltag">(
    "highlighter"
  );
  const [copiedCode, setCopiedCode] = React.useState(false);
  const [drawerCollapsed, setDrawerCollapsed] = React.useState(false);

  const activeModel = PRISM_MODELS.find((m) => m.id === selectedModelId) ?? PRISM_MODELS[0];
  const activePrompt = SAMPLE_PROMPTS[promptIdx];

  return (
    <div
      style={{
        backgroundColor: "var(--lbe-bg-canvas)",
        color: "var(--lbe-ink)",
        fontFamily: "var(--lbe-font-sans)",
      }}
      className="lbe-ambient-hero min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Top studio nav bar */}
        <header
          style={{ borderBottom: "1px solid var(--lbe-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 pb-4"
        >
          <div className="flex items-center gap-2.5">
            <PrismChatMark className="h-7 w-7" />
            <span className="text-sm font-semibold tracking-[-0.02em]">
              {isZh ? "棱镜对话工坊" : "PrismChat Studio"}
            </span>
            <LobeBadge tone="neutral">v2.8</LobeBadge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LobeButton variant="ghost" size="sm">
              {isZh ? "模型路由" : "Models"}
            </LobeButton>
            <LobeButton variant="secondary" size="sm">
              {isZh ? "文档" : "Docs"}
            </LobeButton>
            <LobeButton variant="primary" size="sm">
              <span>{isZh ? "启动工坊" : "Open Studio"}</span>
              <LobeIcon icon={ArrowRight} size="xs" />
            </LobeButton>
          </div>
        </header>

        {/* Hero section with subtle ambient spotlight */}
        <section className="mx-auto max-w-3xl space-y-5 text-center">
          <div className="flex justify-center">
            <LobeBadge tone="info" dot>
              {isZh
                ? "统一多模型路由 · 本地密钥优先 · 1px 曜石美学"
                : "Unified Multi-Model Routing · Local-First Keys · 1px Obsidian"}
            </LobeBadge>
          </div>
          <h1
            style={{ fontFamily: "var(--lbe-font-display)" }}
            className="text-3xl leading-[1.08] font-semibold tracking-[-0.035em] sm:text-5xl"
          >
            {isZh
              ? "为深度思考而生的静谧多模型 AI 工坊"
              : "A quiet obsidian workspace for multi-model thinking"}
          </h1>
          <p
            style={{ color: "var(--lbe-ink-secondary)" }}
            className="mx-auto max-w-2xl text-sm leading-relaxed sm:text-base"
          >
            {isZh
              ? "将推理模型、参数检视器、上下文计量与工具调用轨迹收敛于克制的哑光曜石画布，让每一次对话专注在信息本身。"
              : "Bring frontier models, live parameter controls, context token meters, and collapsible tool traces onto one restrained obsidian canvas."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <LobeButton variant="primary" size="lg">
              <LobeIcon icon={Sparkles} size="sm" />
              <span>{isZh ? "新建多模型会话" : "Start Agent Session"}</span>
            </LobeButton>
            <LobeButton variant="secondary" size="lg">
              <LobeIcon icon={Terminal} size="sm" />
              <span>{isZh ? "浏览智能体模板" : "Browse Agent Presets"}</span>
            </LobeButton>
          </div>
        </section>

        {/* Interactive Multi-Model Preview Dock */}
        <LobeCard surface="panel" elevated className="overflow-hidden p-4 sm:p-6">
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Left: Model & Prompt selector */}
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <div className="space-y-2">
                <div
                  style={{ color: "var(--lbe-ink-muted)" }}
                  className="text-[11px] font-medium uppercase tracking-[0.08em]"
                >
                  {isZh ? "切换推理模型" : "Active Model Route"}
                </div>
                <div className="space-y-2">
                  {PRISM_MODELS.map((m) => {
                    const active = m.id === activeModel.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedModelId(m.id)}
                        style={{
                          backgroundColor: active ? "var(--lbe-bg-card)" : "transparent",
                          border: active
                            ? "1px solid var(--lbe-border-strong)"
                            : "1px solid var(--lbe-border)",
                          borderRadius: "var(--lbe-radius-sm)",
                        }}
                        className="lbe-btn-motion lbe-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 p-3 text-left"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs font-semibold">
                            <span>{m.label}</span>
                            {active ? (
                              <LobeIcon
                                icon={Check}
                                size="xs"
                                className="text-[var(--lbe-positive)]"
                              />
                            ) : null}
                          </div>
                          <div
                            style={{ color: "var(--lbe-ink-muted)" }}
                            className="mt-0.5 truncate text-[11px]"
                          >
                            {m.strength[locale]}
                          </div>
                        </div>
                        <span
                          style={{
                            fontFamily: "var(--lbe-font-mono)",
                            color: "var(--lbe-ink-secondary)",
                          }}
                          className="lbe-tabular shrink-0 text-[11px]"
                        >
                          {m.latencyMs}ms
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <LobeTokenMeter
                used={activePrompt.tokens}
                limit={activeModel.contextWindow}
                inputTokens={Math.round(activePrompt.tokens * 0.72)}
                outputTokens={Math.round(activePrompt.tokens * 0.28)}
                locale={locale}
              />
            </div>

            {/* Right: Live Prompt Preview Canvas */}
            <LobeCard surface="card" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {SAMPLE_PROMPTS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPromptIdx(idx)}
                      style={{
                        backgroundColor:
                          idx === promptIdx ? "var(--lbe-primary)" : "var(--lbe-bg-subtle)",
                        color:
                          idx === promptIdx
                            ? "var(--lbe-ink-on-primary)"
                            : "var(--lbe-ink-secondary)",
                        borderRadius: "var(--lbe-radius-pill)",
                      }}
                      className="lbe-btn-motion lbe-focus-ring cursor-pointer px-3 py-1 text-[11px] font-medium"
                    >
                      {item.title[locale]}
                    </button>
                  ))}
                </div>
                <span
                  style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                  className="lbe-tabular text-[11px]"
                >
                  TTFT {activePrompt.ttft}
                </span>
              </div>

              <div className="space-y-3">
                <div
                  style={{
                    backgroundColor: "var(--lbe-bg-subtle)",
                    border: "1px solid var(--lbe-border)",
                    borderRadius: "var(--lbe-radius-md)",
                  }}
                  className="p-3.5 text-xs leading-relaxed sm:text-[13px]"
                >
                  <div
                    style={{ color: "var(--lbe-ink-muted)" }}
                    className="mb-1 text-[10px] font-medium uppercase tracking-[0.08em]"
                  >
                    {isZh ? "用户提示词" : "User Prompt"}
                  </div>
                  {activePrompt.prompt[locale]}
                </div>

                <div
                  key={`${activeModel.id}-${activePrompt.id}`}
                  style={{
                    backgroundColor: "var(--lbe-bg-panel)",
                    border: "1px solid var(--lbe-border)",
                    borderRadius: "var(--lbe-radius-md)",
                  }}
                  className="lbe-msg-enter space-y-2.5 p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                      <LobeIcon icon={Cpu} size="xs" />
                      <span>{activeModel.label}</span>
                    </span>
                    <LobeBadge tone="positive" dot>
                      {isZh ? "工具核验完成" : "Tool Verified"}
                    </LobeBadge>
                  </div>
                  <p
                    style={{ color: "var(--lbe-ink-secondary)" }}
                    className="text-xs leading-relaxed sm:text-[13px]"
                  >
                    {activePrompt.reply[locale]}
                    <span
                      style={{ backgroundColor: "var(--lbe-primary)" }}
                      className="lbe-cursor-blink ml-1 inline-block h-3.5 w-1.5 align-middle"
                      aria-hidden="true"
                    />
                  </p>
                </div>
              </div>
            </LobeCard>
          </div>
        </LobeCard>

        {/* Authentic LobeUI AIGC Component Showcase (Replacing Generic 3-Pillar Cards) */}
        <LobeCard surface="panel" className="min-w-0 space-y-5 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div
                style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                className="text-[11px] uppercase tracking-[0.1em]"
              >
                @prism-ui/aigc-components
              </div>
              <h2
                style={{ fontFamily: "var(--lbe-font-display)" }}
                className="text-base font-semibold tracking-[-0.02em]"
              >
                {isZh ? "AIGC 交互组件矩阵" : "Interactive AIGC Component Matrix"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "highlighter", icon: Code2, label: "Highlighter" },
                  { id: "panel", icon: PanelRight, label: "DraggablePanel" },
                  { id: "modeltag", icon: SlidersHorizontal, label: "ModelTag" },
                ] as const
              ).map((tab) => {
                const active = showcaseTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setShowcaseTab(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--lbe-primary)" : "var(--lbe-bg-card)",
                      color: active ? "var(--lbe-ink-on-primary)" : "var(--lbe-ink-secondary)",
                      border: "1px solid var(--lbe-border)",
                      borderRadius: "var(--lbe-radius-sm)",
                    }}
                    className="lbe-btn-motion lbe-focus-ring inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium"
                  >
                    <LobeIcon icon={tab.icon} size="xs" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {showcaseTab === "highlighter" ? (
            <div
              style={{
                backgroundColor: "var(--lbe-bg-code)",
                border: "1px solid var(--lbe-border)",
                borderRadius: "var(--lbe-radius-md)",
              }}
              className="overflow-hidden"
            >
              <div
                style={{
                  backgroundColor: "var(--lbe-bg-card)",
                  borderBottom: "1px solid var(--lbe-border)",
                }}
                className="flex items-center justify-between gap-2 px-3.5 py-2 text-[11px]"
              >
                <span
                  style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-secondary)" }}
                >
                  stream-agent.ts · TypeScript
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setCopiedCode(true);
                    window.setTimeout(() => setCopiedCode(false), 1400);
                  }}
                  style={{
                    backgroundColor: "var(--lbe-bg-subtle)",
                    color: "var(--lbe-ink)",
                    borderRadius: "var(--lbe-radius-xs)",
                  }}
                  className="lbe-btn-motion inline-flex cursor-pointer items-center gap-1 px-2 py-1 text-[11px] font-medium"
                >
                  <LobeIcon icon={copiedCode ? Check : Copy} size="xs" />
                  <span>{copiedCode ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                </button>
              </div>
              <pre
                style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-secondary)" }}
                className="overflow-x-auto p-4 text-xs leading-relaxed"
              >
                {`import { ChatList, Highlighter, DraggablePanel } from "@prism-ui/react";

export const AgentSurface = () => (
  <DraggablePanel placement="right" defaultSize={{ width: 280 }}>
    <ChatList data={messages} renderCode={(code) => <Highlighter language="ts">{code}</Highlighter>} />
  </DraggablePanel>
);`}
              </pre>
            </div>
          ) : showcaseTab === "panel" ? (
            <div
              style={{
                backgroundColor: "var(--lbe-bg-canvas)",
                border: "1px solid var(--lbe-border)",
                borderRadius: "var(--lbe-radius-md)",
              }}
              className="grid overflow-hidden md:grid-cols-12"
            >
              <div
                className={`min-w-0 space-y-3 p-4 ${drawerCollapsed ? "md:col-span-12" : "md:col-span-8"}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <LobeIcon icon={MessageSquare} size="xs" />
                    <span>{isZh ? "主对话流画布" : "Primary ChatList Canvas"}</span>
                  </span>
                  <LobeButton
                    variant="secondary"
                    size="sm"
                    onClick={() => setDrawerCollapsed((v) => !v)}
                  >
                    <LobeIcon icon={PanelRight} size="xs" />
                    <span>
                      {drawerCollapsed
                        ? isZh
                          ? "展开右侧检视器"
                          : "Expand Inspector"
                        : isZh
                          ? "折叠右侧检视器"
                          : "Collapse Inspector"}
                    </span>
                  </LobeButton>
                </div>
                <p
                  style={{ color: "var(--lbe-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {isZh
                    ? "支持无级拖拽与一键折叠的 DraggablePanel 布局容器，以 1px 半透明细线分隔对话正文与参数轨道。"
                    : "Resizable, one-click collapsible DraggablePanel layout separating streaming prose from parameter controls with 1px hairlines."}
                </p>
              </div>
              {!drawerCollapsed ? (
                <div
                  style={{
                    backgroundColor: "var(--lbe-bg-card)",
                    borderColor: "var(--lbe-border)",
                  }}
                  className="space-y-2 border-t p-4 md:col-span-4 md:border-t-0 md:border-l"
                >
                  <div
                    style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                    className="text-[10px] uppercase tracking-[0.08em]"
                  >
                    INSPECTOR · 280PX
                  </div>
                  <div className="lbe-tabular flex justify-between text-xs">
                    <span style={{ color: "var(--lbe-ink-secondary)" }}>Temperature</span>
                    <span className="font-mono">0.40</span>
                  </div>
                  <div className="lbe-tabular flex justify-between text-xs">
                    <span style={{ color: "var(--lbe-ink-secondary)" }}>Max Tokens</span>
                    <span className="font-mono">8,192</span>
                  </div>
                  <div className="lbe-tabular flex justify-between text-xs">
                    <span style={{ color: "var(--lbe-ink-secondary)" }}>Tool Calls</span>
                    <span className="font-mono">Parallel</span>
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-3">
              {PRISM_MODELS.map((m) => (
                <LobeCard key={m.id} surface="card" className="space-y-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold">{m.label}</span>
                    <LobeBadge tone="neutral">{Math.round(m.contextWindow / 1000)}K</LobeBadge>
                  </div>
                  <div
                    style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                    className="lbe-tabular text-[11px]"
                  >
                    {m.id} · {m.latencyMs}ms
                  </div>
                  <p style={{ color: "var(--lbe-ink-secondary)" }} className="text-xs">
                    {m.strength[locale]}
                  </p>
                </LobeCard>
              ))}
            </div>
          )}
        </LobeCard>
      </div>
    </div>
  );
}
