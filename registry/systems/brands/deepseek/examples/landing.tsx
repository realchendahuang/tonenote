import {
  ArrowRight,
  Atom,
  Code2,
  Globe,
  MessageSquare,
  Monitor,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  DeepCompassMark,
  DS_MODELS,
  DsBadge,
  DsIcon,
  DsSendButton,
  DsThinkingTrace,
  DsTogglePill,
} from "../primitives";

interface SamplePrompt {
  id: string;
  label: { zh: string; en: string };
  query: { zh: string; en: string };
  thought: { zh: string[]; en: string[] };
  answer: { zh: string; en: string };
}

const SAMPLE_PROMPTS: SamplePrompt[] = [
  {
    id: "mla",
    label: { zh: "解释 MLA 如何压缩 KV Cache", en: "How MLA compresses KV cache" },
    query: {
      zh: "用简明工程语言说明多头潜在注意力（MLA）如何降低长上下文推理显存。",
      en: "Explain in concise engineering terms how Multi-Head Latent Attention (MLA) cuts long-context KV memory.",
    },
    thought: {
      zh: [
        "目标是用清晰直白的工程结构解释 MLA，避免堆砌公式，重点突出低秩联合压缩与矩阵吸收（absorption）。",
        "核心路径：缓存低维潜向量 c_KV 而非完整的多头 K/V 矩阵；在解码阶段通过权重吸收直接计算注意力分数。",
      ],
      en: [
        "Frame MLA practically: avoid heavy derivations and highlight low-rank joint compression plus matrix absorption.",
        "Key insight: cache a compact latent vector c_KV instead of per-head K/V tensors, then absorb projection weights during decode.",
      ],
    },
    answer: {
      zh: "MLA 将每个 token 的 Key 与 Value 联合投影为一个低维潜向量 c_KV 存入显存，使单 token 缓存体积较标准 MHA 压缩 90% 以上；解码时将升维矩阵吸收进 Query 与输出权重中，无需显式还原完整 K/V 即可完成注意力计算。",
      en: "MLA projects each token's Keys and Values jointly into a compact latent vector c_KV, shrinking per-token KV cache footprint by over 90% versus standard MHA. At decode time, up-projection weights are absorbed into Q and output matrices so attention runs without materializing full K/V tensors.",
    },
  },
  {
    id: "sql",
    label: { zh: "优化慢查询索引策略", en: "Optimize slow SQL index plan" },
    query: {
      zh: "订单表千万级数据按 tenant_id + created_at 倒序分页很慢，怎么设计联合索引与游标分页？",
      en: "Pagination on a 10M-row orders table ordered by tenant_id + created_at DESC is slow. Recommend an index and keyset plan.",
    },
    thought: {
      zh: [
        "传统 OFFSET 在深分页时会扫描并丢弃大量行，优先改用基于 (created_at, id) 的复合游标分页。",
        "索引列顺序遵循等值过滤在前、排序字段在后：(tenant_id, created_at DESC, id DESC)。",
      ],
      en: [
        "Large OFFSET scans and discards rows linearly; replace it with keyset pagination anchored on (created_at, id).",
        "Order composite index columns with equality first, sort second: (tenant_id, created_at DESC, id DESC).",
      ],
    },
    answer: {
      zh: "建立联合索引 (tenant_id, created_at DESC, id DESC)，并用游标条件 WHERE tenant_id = ? AND (created_at, id) < (?, ?) 替代 OFFSET。单页查询复杂度可从线性扫描降至稳定 O(log N)。",
      en: "Create a composite index on (tenant_id, created_at DESC, id DESC) and replace OFFSET with keyset filtering WHERE tenant_id = ? AND (created_at, id) < (?, ?). Deep-page latency drops from linear scan to steady O(log N).",
    },
  },
  {
    id: "cache",
    label: { zh: "上下文缓存命中率怎么提高", en: "Maximize context cache hits" },
    query: {
      zh: "调用 DeepSeek API 做多轮 Agent 时，怎样组织 prompt 前缀来最大化上下文缓存命中率？",
      en: "How should I structure prompt prefixes in multi-turn agent loops to maximize DeepSeek context cache hits?",
    },
    thought: {
      zh: [
        "上下文硬盘缓存基于严格前缀匹配（prefix match），任何插入在头部变化的字段都会导致整段失效。",
        "最佳实践：把系统指令、工具 schema、静态文档固定在最前方，把动态时间戳与用户最新轮次留在末尾。",
      ],
      en: [
        "Disk context caching relies on exact prefix matching; any volatile token near the top invalidates the entire prefix.",
        "Best practice: pin system instructions, tool schemas, and static docs first; keep timestamps and fresh user turns at the tail.",
      ],
    },
    answer: {
      zh: "将稳定的系统提示词、工具声明（Tool Schemas）和只读背景资料严格固定在消息数组最前，避免在 System Prompt 中拼接当前时间戳或随机请求 ID；仅向尾部追加新增对话轮次即可持续命中缓存。",
      en: "Pin immutable system instructions, tool schemas, and static reference context at the very front of the message array. Never inject current timestamps or request UUIDs into the prefix; append only new turns at the tail to sustain high cache hits.",
    },
  },
];

export default function DeepSeekLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const [viewLang, setViewLang] = React.useState<"zh" | "en">(locale);
  const [prompt, setPrompt] = React.useState("");
  const [deepThink, setDeepThink] = React.useState(true);
  const [smartSearch, setSmartSearch] = React.useState(false);
  const [activeResult, setActiveResult] = React.useState<SamplePrompt | null>(null);
  const [isThinking, setIsThinking] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    setViewLang(locale);
  }, [locale]);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const isZh = viewLang === "zh";

  const runPrompt = (sample?: SamplePrompt) => {
    const picked = sample ?? SAMPLE_PROMPTS[0];
    const queryText = sample ? sample.query[viewLang] : prompt.trim() || picked.query[viewLang];
    if (sample) setPrompt(queryText);

    const customResult: SamplePrompt = sample
      ? sample
      : {
          id: "custom",
          label: { zh: queryText, en: queryText },
          query: { zh: queryText, en: queryText },
          thought: picked.thought,
          answer: {
            zh: `已按${deepThink ? "深度思考" : "标准对话"}${smartSearch ? " + 联网检索" : ""}模式解析「${queryText}」。建议先拆解核心约束，再通过分步验证收束可执行方案。`,
            en: `Analyzed "${queryText}" via ${deepThink ? "DeepThink" : "Standard"}${smartSearch ? " + Web Search" : ""}. Start by isolating key constraints, then verify each step toward a concise implementation.`,
          },
        };

    setIsThinking(true);
    setActiveResult(customResult);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setIsThinking(false);
    }, 650);
  };

  return (
    <div
      className="min-h-full"
      style={{
        backgroundColor: "var(--ds-bg-canvas)",
        color: "var(--ds-ink)",
        fontFamily: "var(--ds-font-sans)",
      }}
    >
      {/* Signature Misty Cool-Blue Grid Horizon (deepseek.com) */}
      <section className="ds-hero-mist relative flex min-h-[580px] flex-col justify-between px-4 pt-5 pb-14 sm:px-8">
        {/* Top Minimal Header */}
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span style={{ color: "var(--ds-whale-blue)" }}>
              <DeepCompassMark className="h-6 w-6" />
            </span>
            <span
              className="text-[19px] font-semibold tracking-[-0.03em]"
              style={{ fontFamily: "var(--ds-font-display)", color: "var(--ds-whale-blue)" }}
            >
              deepseek
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="ds-control cursor-pointer px-3 py-1.5 text-[13.5px] font-normal hover:opacity-75"
              style={{
                borderRadius: "var(--ds-radius-pill)",
                color: "var(--ds-ink-display)",
              }}
            >
              {isZh ? "获取 APP" : "Get App"}
            </button>

            {/* Segmented 中文 | EN pill */}
            <div
              className="inline-flex items-center p-0.5 text-[12px]"
              style={{
                borderRadius: "var(--ds-radius-pill)",
                border: "1px solid var(--ds-border)",
                backgroundColor: "var(--ds-bg-surface)",
              }}
            >
              {(["zh", "en"] as const).map((lang) => {
                const selected = viewLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setViewLang(lang)}
                    className="ds-control cursor-pointer px-2.5 py-1 font-medium"
                    style={{
                      borderRadius: "var(--ds-radius-pill)",
                      backgroundColor: selected ? "var(--ds-bg-elevated)" : "transparent",
                      color: selected ? "var(--ds-ink)" : "var(--ds-ink-muted)",
                      boxShadow: selected ? "var(--ds-shadow-card)" : "none",
                    }}
                  >
                    {lang === "zh" ? "中文" : "EN"}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Center Horizon Stage */}
        <div className="mx-auto my-auto flex w-full max-w-3xl flex-col items-center pt-12 pb-6 text-center">
          {/* Announcement Sparkle Line */}
          <div
            className="mb-7 inline-flex max-w-2xl items-center gap-2 text-[13px] leading-[1.6]"
            style={{ color: "var(--ds-ink-secondary)" }}
          >
            <span style={{ color: "var(--ds-primary-text)" }}>
              <DsIcon icon={Sparkles} size="xs" />
            </span>
            <span>
              {isZh
                ? "DeepSeek-V3.2 与 DeepSeek-R1 全面开放上下文硬盘缓存与 OpenAI / Anthropic 双兼容接口"
                : "DeepSeek-V3.2 & DeepSeek-R1 now include automatic context caching with OpenAI & Anthropic API compatibility"}
            </span>
            <DsIcon icon={ArrowRight} size="xs" />
          </div>

          {/* Spacious 400-weight Wide-Tracked Display Slogan */}
          <h1
            className={`mb-9 text-[34px] font-normal sm:text-[46px] ${
              isZh ? "tracking-[0.22em]" : "tracking-[-0.025em]"
            }`}
            style={{
              fontFamily: "var(--ds-font-display)",
              color: "var(--ds-ink-display)",
              lineHeight: 1.2,
            }}
          >
            {isZh ? "探索未至之境" : "Into the Unknown"}
          </h1>

          {/* Signature 24px Floating Composer Capsule */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runPrompt();
            }}
            className="ds-composer-ring w-full max-w-[700px] p-4 text-left"
            style={{
              borderRadius: "var(--ds-radius-composer)",
              backgroundColor: "var(--ds-bg-elevated)",
              border: "1px solid var(--ds-border)",
              boxShadow: "var(--ds-shadow-composer)",
            }}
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
              placeholder={isZh ? "问点什么，一起探索" : "Ask anything to explore together"}
              className="w-full resize-none bg-transparent px-1 text-[15px] leading-[1.6] focus:outline-none"
              style={{
                color: "var(--ds-ink)",
                fontFamily: "var(--ds-font-sans)",
              }}
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <DsTogglePill
                  active={deepThink}
                  onClick={() => setDeepThink((v) => !v)}
                  icon={Atom}
                >
                  {isZh ? "深度思考" : "DeepThink"}
                </DsTogglePill>
                <DsTogglePill
                  active={smartSearch}
                  onClick={() => setSmartSearch((v) => !v)}
                  icon={Globe}
                >
                  {isZh ? "智能搜索" : "Search"}
                </DsTogglePill>
              </div>
              <DsSendButton
                streaming={isThinking}
                disabled={false}
                label={isZh ? "发送提问" : "Send prompt"}
                onClick={() => runPrompt()}
              />
            </div>
          </form>

          {/* Three Entry Pill Actions (matching www.deepseek.com) */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {[
              { icon: MessageSquare, zh: "和 DeepSeek 对话", en: "Start Now" },
              { icon: Terminal, zh: "API 开放平台", en: "API Platform" },
              { icon: Monitor, zh: "桌面端与 CLI", en: "Desktop & CLI" },
            ].map((item, idx) => (
              <button
                key={item.en}
                type="button"
                onClick={() => runPrompt(SAMPLE_PROMPTS[idx])}
                className="ds-control inline-flex cursor-pointer items-center gap-2 px-4 py-2 text-[13.5px] font-medium hover:opacity-85"
                style={{
                  borderRadius: "var(--ds-radius-pill)",
                  backgroundColor: "var(--ds-bg-elevated)",
                  border: "1px solid var(--ds-border)",
                  color: "var(--ds-ink)",
                  boxShadow: "var(--ds-shadow-card)",
                }}
              >
                <DsIcon icon={item.icon} size="xs" />
                <span>{isZh ? item.zh : item.en}</span>
              </button>
            ))}
          </div>

          {/* Quick Interactive Preview Result (appears on click/submit) */}
          {activeResult ? (
            <div
              className="ds-msg-in mt-7 w-full max-w-[700px] space-y-3 p-5 text-left"
              style={{
                borderRadius: "var(--ds-radius-lg)",
                backgroundColor: "var(--ds-bg-elevated)",
                border: "1px solid var(--ds-border)",
                boxShadow: "var(--ds-shadow-card)",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-medium" style={{ color: "var(--ds-ink)" }}>
                  {activeResult.query[viewLang]}
                </span>
                <DsBadge tone="brand">
                  {deepThink ? "DeepSeek-R1" : "DeepSeek-V3.2"}
                </DsBadge>
              </div>
              {deepThink ? (
                <DsThinkingTrace
                  locale={viewLang}
                  durationSec={12}
                  thinking={isThinking}
                  steps={activeResult.thought[viewLang]}
                />
              ) : null}
              {!isThinking ? (
                <p
                  className="text-[14.5px] leading-[1.7]"
                  style={{ color: "var(--ds-ink-body)" }}
                >
                  {activeResult.answer[viewLang]}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Starter Prompt Suggestions */}
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-center gap-2 pt-4">
          {SAMPLE_PROMPTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => runPrompt(item)}
              className="ds-control cursor-pointer px-3 py-1.5 text-[12px]"
              style={{
                borderRadius: "var(--ds-radius-pill)",
                backgroundColor: "var(--ds-bg-surface)",
                border: "1px solid var(--ds-border)",
                color: "var(--ds-ink-secondary)",
              }}
            >
              {item.label[viewLang]}
            </button>
          ))}
        </div>
      </section>

      {/* Open Model Lineup Section */}
      <section
        className="border-t px-4 pt-12 pb-24 sm:px-8"
        style={{ borderColor: "var(--ds-border)", backgroundColor: "var(--ds-bg-canvas)" }}
      >
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                className="text-[20px] font-semibold tracking-[-0.02em]"
                style={{ color: "var(--ds-ink-display)" }}
              >
                {isZh ? "开源权重与推理模型矩阵" : "Open-Weight Model Lineup"}
              </h2>
              <p className="mt-1 text-[13.5px]" style={{ color: "var(--ds-ink-muted)" }}>
                {isZh
                  ? "统一 128K 上下文与硬盘前缀缓存，兼顾深度推理与高并发工程调用"
                  : "Unified 128K context and disk prefix caching for reasoning and production throughput"}
              </p>
            </div>
            <DsBadge tone="neutral">
              <DsIcon icon={Code2} size="xs" />
              <span>MIT Open Weights</span>
            </DsBadge>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {DS_MODELS.map((model) => (
              <div
                key={model.id}
                className="flex flex-col justify-between space-y-4 p-5"
                style={{
                  borderRadius: "var(--ds-radius-lg)",
                  backgroundColor: "var(--ds-bg-surface)",
                  border: "1px solid var(--ds-border)",
                }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[16px] font-semibold tracking-[-0.015em]"
                      style={{ color: "var(--ds-ink)" }}
                    >
                      {model.name}
                    </span>
                    <DsBadge tone={model.id === "deepseek-reasoner" ? "brand" : "neutral"}>
                      {model.badge[viewLang]}
                    </DsBadge>
                  </div>
                  <p className="text-[13px] leading-[1.6]" style={{ color: "var(--ds-ink-secondary)" }}>
                    {model.note[viewLang]}
                  </p>
                </div>

                <div
                  className="ds-tabular flex items-center justify-between border-t pt-3 font-mono text-[11.5px]"
                  style={{ borderColor: "var(--ds-border)", color: "var(--ds-ink-muted)" }}
                >
                  <span>{model.id}</span>
                  <span style={{ color: "var(--ds-primary-text)" }}>
                    {isZh ? `缓存命中 ${model.inputHitPrice}/M` : `Hit ${model.inputHitPrice}/M`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
