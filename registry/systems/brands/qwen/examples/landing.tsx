import {
  ArrowRight,
  BarChart3,
  Brain,
  Code2,
  Eye,
  GitBranch,
  Layers,
  Paperclip,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  QW_MODELS,
  QwBadge,
  QwButton,
  QwIcon,
  QwModelPill,
  QwSendButton,
  QwThinkingBlock,
  QwThinkingBudgetSlider,
  QwenPrismMark,
  type QwModelId,
  type QwThinkingBudget,
} from "../primitives";

interface StarterPrompt {
  id: string;
  modelId: QwModelId;
  recommendedBudget: QwThinkingBudget;
  icon: "dashboard" | "vision" | "coder";
  label: { zh: string; en: string };
  query: { zh: string; en: string };
  thought: { zh: string[]; en: string[] };
  artifactTitle: { zh: string; en: string };
  artifactKind: string;
  summary: { zh: string; en: string };
  metrics: Array<{ label: string; value: string; delta: string }>;
}

const STARTER_PROMPTS: StarterPrompt[] = [
  {
    id: "dashboard-html",
    modelId: "qwen3-max",
    recommendedBudget: 16,
    icon: "dashboard",
    label: { zh: "生成交互式看板 HTML", en: "Generate Interactive KPI HTML" },
    query: {
      zh: "生成一个单文件交互式推理集群指标看板 HTML，支持时间区间切换与延迟柱状图预览。",
      en: "Generate a single-file interactive inference cluster KPI dashboard HTML with range filters and latency bars.",
    },
    thought: {
      zh: [
        "规划看板信息层级：顶部聚合 P95 首字延迟、吞吐 TPS 与 KV 命中率三组核心指标，中部绘制可切换时间维度的柱状分布。",
        "采用内联样式变量与轻量脚本封装，确保生成的 Artifact 可在右侧分栏直接渲染交互。",
      ],
      en: [
        "Organize KPI hierarchy: pin TTFT P95, token throughput, and KV hit ratio above an interactive range-filtered bar chart.",
        "Emit self-contained HTML with clean semantic structure so Live Artifacts renders without external dependencies.",
      ],
    },
    artifactTitle: { zh: "集群实时指标看板", en: "Cluster Telemetry HUD" },
    artifactKind: "HTML · Live Artifact",
    summary: {
      zh: "已生成单文件交互看板并注入时间窗口状态机，点击任意柱条可查看该时段吞吐与缓存命中明细。",
      en: "Generated a self-contained HTML dashboard with interactive range filters and clickable throughput bars.",
    },
    metrics: [
      { label: "TPS", value: "4,820/s", delta: "+16.4%" },
      { label: "TTFT P95", value: "218 ms", delta: "-12.1%" },
      { label: "KV Hit", value: "91.2%", delta: "+4.8%" },
    ],
  },
  {
    id: "multimodal-chart",
    modelId: "qwen-vl",
    recommendedBudget: 4,
    icon: "vision",
    label: { zh: "多模态图表解析", en: "Multimodal Chart Analysis" },
    query: {
      zh: "解析上传的季度成本折线图截图，提取异常拐点坐标并输出结构化 JSON 归因报告。",
      en: "Analyze the uploaded quarterly cost chart screenshot, extract anomaly inflection points, and output structured JSON.",
    },
    thought: {
      zh: [
        "定位图像中坐标轴刻度与双序列折线颜色图例，核对 W28 至 W31 区间算力成本突增 34% 的拐点。",
        "关联批处理队列峰值标注，将图像元素映射为可复现的结构化指标对象。",
      ],
      en: [
        "Locate chart axes and series legends, detecting the 34% compute spike inflection between W28 and W31.",
        "Align visual callouts with batch queue peaks to synthesize a verifiable structured JSON report.",
      ],
    },
    artifactTitle: { zh: "图表视觉归因面板", en: "Visual Chart Extraction" },
    artifactKind: "JSON · Vision Report",
    summary: {
      zh: "识别出 3 处成本异常拐点与对应图例数值，误差控制在 0.4% 以内，已同步为可导出结构化表格。",
      en: "Extracted 3 cost anomaly inflections with under 0.4% axis error and mapped them into an exportable table.",
    },
    metrics: [
      { label: "Inflections", value: "3 Peaks", delta: "W29 Max" },
      { label: "OCR Conf.", value: "99.4%", delta: "High" },
      { label: "Series", value: "4 Lines", delta: "Parsed" },
    ],
  },
  {
    id: "qwen3-coder",
    modelId: "qwen3-coder",
    recommendedBudget: 16,
    icon: "coder",
    label: { zh: "Qwen3-Coder 重构", en: "Qwen3-Coder Refactor" },
    query: {
      zh: "用 Qwen3-Coder 将回调嵌套的 Node 流式代理重构为带背压控制与优雅取消的 AsyncGenerator。",
      en: "Refactor a callback-heavy Node streaming proxy into an AsyncGenerator with backpressure and AbortSignal support.",
    },
    thought: {
      zh: [
        "识别原有代码在下游读取变慢时缺少 pause/resume 节流，容易在高并发 SSE 转发中引发内存堆积。",
        "改写为 AsyncIterable 管道并绑定 AbortController，确保客户端断连后 50ms 内释放上游推理连接。",
      ],
      en: [
        "Spot missing backpressure in the legacy callback stream where slow consumers cause unbounded SSE buffering.",
        "Rewrite as an AsyncIterable pipeline wired to AbortController so upstream inference sockets close cleanly on disconnect.",
      ],
    },
    artifactTitle: { zh: "流式背压重构差异", en: "Backpressure Refactor Diff" },
    artifactKind: "TypeScript · Refactor",
    summary: {
      zh: "消除 4 层嵌套回调，内存驻留峰值下降 62%，并补充了断连取消与超时重试单元测试。",
      en: "Removed 4 nested callback layers, cut peak RSS by 62%, and added cancellation and retry unit tests.",
    },
    metrics: [
      { label: "Peak RSS", value: "-62%", delta: "Bounded" },
      { label: "Cancel", value: "< 35 ms", delta: "AbortSignal" },
      { label: "Tests", value: "14 / 14", delta: "Passing" },
    ],
  },
];

export default function QwenLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const [viewLang, setViewLang] = React.useState<"zh" | "en">(locale);
  const [selectedModelId, setSelectedModelId] = React.useState<QwModelId>("qwen3-max");
  const [thinkingEnabled, setThinkingEnabled] = React.useState(true);
  const [budget, setBudget] = React.useState<QwThinkingBudget>(16);
  const [prompt, setPrompt] = React.useState("");
  const [activeResult, setActiveResult] = React.useState<StarterPrompt | null>(null);
  const [isRunning, setIsRunning] = React.useState(false);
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
  const activeModel = QW_MODELS.find((m) => m.id === selectedModelId) ?? QW_MODELS[0];

  const handleSelectModel = (modelId: QwModelId) => {
    setSelectedModelId(modelId);
    const nextModel = QW_MODELS.find((m) => m.id === modelId);
    if (nextModel) {
      setBudget(nextModel.defaultBudget);
      setThinkingEnabled(nextModel.defaultBudget > 0);
    }
  };

  const handleToggleThinking = () => {
    if (thinkingEnabled) {
      setThinkingEnabled(false);
      setBudget(0);
    } else {
      setThinkingEnabled(true);
      setBudget(activeModel.defaultBudget > 0 ? activeModel.defaultBudget : 16);
    }
  };

  const handleBudgetChange = (next: QwThinkingBudget) => {
    setBudget(next);
    setThinkingEnabled(next > 0);
  };

  const runPrompt = (sample?: StarterPrompt) => {
    const picked = sample ?? STARTER_PROMPTS[0];
    const queryText = sample ? sample.query[viewLang] : prompt.trim() || picked.query[viewLang];
    if (sample) {
      setPrompt(queryText);
      setSelectedModelId(sample.modelId);
      setBudget(sample.recommendedBudget);
      setThinkingEnabled(sample.recommendedBudget > 0);
    }

    const resolved: StarterPrompt = sample
      ? sample
      : {
          ...picked,
          id: "custom",
          query: { zh: queryText, en: queryText },
          summary: {
            zh: `已通过 ${activeModel.name}（思考预算 ${budget}K tokens）解析需求，生成可交互 Artifact 草案并就绪分栏预览。`,
            en: `Processed with ${activeModel.name} (${budget}K thinking budget) and staged an interactive Artifact ready for split preview.`,
          },
        };

    setIsRunning(true);
    setActiveResult(resolved);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setIsRunning(false);
    }, 620);
  };

  return (
    <div
      className="min-h-full"
      style={{
        backgroundColor: "var(--qw-bg-canvas)",
        color: "var(--qw-ink)",
        fontFamily: "var(--qw-font-sans)",
      }}
    >
      {/* Top Prism Horizon Entry */}
      <section className="qw-prism-horizon relative flex min-h-[600px] flex-col justify-between px-4 pt-5 pb-14 sm:px-8">
        {/* Header Bar */}
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span style={{ color: "var(--qw-primary)" }}>
              <QwenPrismMark className="h-6 w-6" />
            </span>
            <span
              className="text-[18px] font-semibold tracking-[-0.025em]"
              style={{ fontFamily: "var(--qw-font-display)", color: "var(--qw-ink)" }}
            >
              {isZh ? "通义千问 Qwen" : "Qwen"}
            </span>
            <QwBadge tone="brand" className="hidden sm:inline-flex">
              Apache-2.0
            </QwBadge>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className="hidden items-center gap-1.5 text-[12.5px] sm:inline-flex"
              style={{ color: "var(--qw-ink-secondary)" }}
            >
              <QwIcon icon={GitBranch} size="xs" />
              <span>QwenLM/Qwen3</span>
            </span>

            {/* Segmented 中文 | EN switch */}
            <div
              className="inline-flex items-center p-0.5 text-[12px]"
              style={{
                borderRadius: "var(--qw-radius-pill)",
                border: "1px solid var(--qw-border)",
                backgroundColor: "var(--qw-bg-surface)",
              }}
            >
              {(["zh", "en"] as const).map((lang) => {
                const selected = viewLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setViewLang(lang)}
                    className="qw-control cursor-pointer px-2.5 py-1 font-medium"
                    style={{
                      borderRadius: "var(--qw-radius-pill)",
                      backgroundColor: selected ? "var(--qw-bg-elevated)" : "transparent",
                      color: selected ? "var(--qw-ink)" : "var(--qw-ink-muted)",
                      boxShadow: selected ? "var(--qw-shadow-card)" : "none",
                    }}
                  >
                    {lang === "zh" ? "中文" : "EN"}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Center Open-Weight Entry Stage */}
        <div className="mx-auto my-auto flex w-full max-w-3xl flex-col items-center pt-10 pb-4 text-center">
          {/* Announcement Line */}
          <div
            className="mb-5 inline-flex max-w-2xl items-center gap-2 px-3.5 py-1 text-[12.5px]"
            style={{
              borderRadius: "var(--qw-radius-pill)",
              backgroundColor: "var(--qw-primary-soft)",
              border: "1px solid var(--qw-primary-border)",
              color: "var(--qw-primary-text)",
            }}
          >
            <QwIcon icon={Sparkles} size="xs" />
            <span className="font-medium">
              {isZh
                ? "Qwen3 混合思考全面开源 · 自由调节思考预算与实时 Artifacts 预览"
                : "Qwen3 Hybrid Thinking Open Weights · Tunable Thinking Budget & Live Artifacts"}
            </span>
            <QwIcon icon={ArrowRight} size="xs" />
          </div>

          <h1
            className="mb-3 text-[30px] font-semibold tracking-[-0.03em] sm:text-[42px]"
            style={{
              fontFamily: "var(--qw-font-display)",
              color: "var(--qw-ink)",
              lineHeight: 1.18,
            }}
          >
            {isZh ? "混合思考，所想即所得" : "Think at Your Pace. Build Live Artifacts."}
          </h1>
          <p
            className="mb-6 max-w-xl text-[14.5px] leading-[1.65]"
            style={{ color: "var(--qw-ink-secondary)" }}
          >
            {isZh
              ? "在 Qwen3-Max、Qwen3-Coder、Qwen-VL 与 QwQ-Thinking 间一键切换，按任务复杂度调节 0K–32K 思考预算。"
              : "Switch effortlessly across Qwen3-Max, Qwen3-Coder, Qwen-VL, and QwQ-Thinking with explicit 0K–32K token reasoning budgets."}
          </p>

          {/* Model Selector Bar */}
          <div
            className="mb-4 flex w-full flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label={isZh ? "选择千问模型" : "Select Qwen model"}
          >
            {QW_MODELS.map((model) => (
              <QwModelPill
                key={model.id}
                model={model}
                active={model.id === selectedModelId}
                onClick={() => handleSelectModel(model.id)}
              />
            ))}
          </div>

          {/* Floating 20px Qwen Composer with Inline Thinking Budget Toggle & Slider */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runPrompt();
            }}
            className="qw-composer-ring w-full max-w-[720px] space-y-3 p-4 text-left"
            style={{
              borderRadius: "var(--qw-radius-composer)",
              backgroundColor: "var(--qw-bg-elevated)",
              border: "1px solid var(--qw-border)",
              boxShadow: "var(--qw-shadow-composer)",
            }}
          >
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-[12px] font-medium" style={{ color: "var(--qw-primary-text)" }}>
                {activeModel.name} · {activeModel.capability[viewLang]}
              </span>
              <span
                className="qw-tabular font-mono text-[11px]"
                style={{ color: "var(--qw-ink-muted)" }}
              >
                {activeModel.contextWindow} ctx
              </span>
            </div>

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
              placeholder={
                isZh
                  ? "输入代码需求、数据分析或交互式 HTML 创意，实时生成可运行 Artifact…"
                  : "Describe an engineering task, chart analysis, or interactive HTML Artifact…"
              }
              className="w-full resize-none bg-transparent px-1 text-[14.5px] leading-[1.6] focus:outline-none"
              style={{ color: "var(--qw-ink)", fontFamily: "var(--qw-font-sans)" }}
            />

            {/* Inline Composer Controls: Thinking Toggle + Budget Slider + Send */}
            <div
              className="flex flex-wrap items-center justify-between gap-2.5 border-t pt-3"
              style={{ borderColor: "var(--qw-border-subtle)" }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={thinkingEnabled}
                  onClick={handleToggleThinking}
                  className="qw-control inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-[12px] font-medium"
                  style={{
                    borderRadius: "var(--qw-radius-pill)",
                    backgroundColor: thinkingEnabled
                      ? "var(--qw-primary-soft)"
                      : "var(--qw-bg-surface)",
                    border: `1px solid ${
                      thinkingEnabled ? "var(--qw-primary-border)" : "var(--qw-border)"
                    }`,
                    color: thinkingEnabled ? "var(--qw-primary-text)" : "var(--qw-ink-secondary)",
                  }}
                >
                  <QwIcon icon={Brain} size="xs" />
                  <span>{isZh ? "深度思考" : "Thinking"}</span>
                </button>

                <QwThinkingBudgetSlider
                  compact
                  locale={viewLang}
                  value={budget}
                  onChange={handleBudgetChange}
                />
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={isZh ? "上传多模态附件" : "Attach file"}
                  className="qw-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                  style={{
                    borderRadius: "var(--qw-radius-pill)",
                    color: "var(--qw-ink-secondary)",
                  }}
                >
                  <QwIcon icon={Paperclip} size="sm" />
                </button>
                <QwSendButton
                  streaming={isRunning}
                  label={isZh ? "发送提问" : "Send prompt"}
                  onClick={() => runPrompt()}
                />
              </div>
            </div>
          </form>

          {/* Starter Engineering & Artifact Prompts */}
          <div className="mt-5 flex w-full max-w-[720px] flex-wrap items-center justify-center gap-2.5">
            {STARTER_PROMPTS.map((item) => {
              const IconComp =
                item.icon === "dashboard" ? BarChart3 : item.icon === "vision" ? Eye : Code2;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => runPrompt(item)}
                  className="qw-control inline-flex cursor-pointer items-center gap-2 px-3.5 py-2 text-[13px] font-medium hover:opacity-85"
                  style={{
                    borderRadius: "var(--qw-radius-pill)",
                    backgroundColor: "var(--qw-bg-elevated)",
                    border: "1px solid var(--qw-border)",
                    color: "var(--qw-ink)",
                    boxShadow: "var(--qw-shadow-card)",
                  }}
                >
                  <span style={{ color: "var(--qw-primary-text)" }}>
                    <QwIcon icon={IconComp} size="xs" />
                  </span>
                  <span>{item.label[viewLang]}</span>
                </button>
              );
            })}
          </div>

          {/* Instant Artifact & Thinking Preview Result */}
          {activeResult ? (
            <div
              className="qw-msg-in mt-6 w-full max-w-[720px] space-y-3.5 p-5 text-left"
              style={{
                borderRadius: "var(--qw-radius-lg)",
                backgroundColor: "var(--qw-bg-elevated)",
                border: "1px solid var(--qw-border)",
                boxShadow: "var(--qw-shadow-card)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[13.5px] font-medium" style={{ color: "var(--qw-ink)" }}>
                  {activeResult.query[viewLang]}
                </span>
                <QwBadge tone="brand">{activeModel.name}</QwBadge>
              </div>

              {budget > 0 ? (
                <QwThinkingBlock
                  locale={viewLang}
                  budgetK={budget}
                  usedTokens={budget === 4 ? 760 : budget === 16 ? 1920 : 5420}
                  durationSec={budget === 4 ? 1.6 : budget === 16 ? 3.8 : 8.1}
                  thinking={isRunning}
                  defaultOpen
                  steps={activeResult.thought[viewLang]}
                />
              ) : null}

              {!isRunning ? (
                <div className="space-y-3">
                  <p
                    className="text-[14px] leading-[1.68]"
                    style={{ color: "var(--qw-ink-body)" }}
                  >
                    {activeResult.summary[viewLang]}
                  </p>

                  {/* Compact Live Artifact Preview Strip */}
                  <div
                    className="space-y-3 p-3.5"
                    style={{
                      borderRadius: "var(--qw-radius-md)",
                      backgroundColor: "var(--qw-bg-sidebar)",
                      border: "1px solid var(--qw-primary-border)",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="flex h-7 w-7 items-center justify-center"
                          style={{
                            borderRadius: "var(--qw-radius-sm)",
                            backgroundColor: "var(--qw-primary-soft)",
                            color: "var(--qw-primary-text)",
                          }}
                        >
                          <QwIcon icon={Layers} size="xs" />
                        </span>
                        <div>
                          <div className="text-[13px] font-semibold" style={{ color: "var(--qw-ink)" }}>
                            {activeResult.artifactTitle[viewLang]}
                          </div>
                          <div
                            className="font-mono text-[11px]"
                            style={{ color: "var(--qw-ink-muted)" }}
                          >
                            {activeResult.artifactKind}
                          </div>
                        </div>
                      </div>
                      <QwBadge tone="success">{isZh ? "已渲染就绪" : "Ready"}</QwBadge>
                    </div>

                    <div className="qw-tabular grid grid-cols-3 gap-2">
                      {activeResult.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="p-2.5"
                          style={{
                            borderRadius: "var(--qw-radius-sm)",
                            backgroundColor: "var(--qw-bg-elevated)",
                            border: "1px solid var(--qw-border)",
                          }}
                        >
                          <div
                            className="font-mono text-[10.5px]"
                            style={{ color: "var(--qw-ink-muted)" }}
                          >
                            {metric.label}
                          </div>
                          <div className="mt-0.5 font-mono text-[14px] font-semibold">
                            {metric.value}
                          </div>
                          <div
                            className="font-mono text-[10.5px]"
                            style={{ color: "var(--qw-primary-text)" }}
                          >
                            {metric.delta}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      {/* Open-Weight Apache-2.0 Model Family Lineup */}
      <section
        className="border-t px-4 pt-12 pb-24 sm:px-8"
        style={{ borderColor: "var(--qw-border)", backgroundColor: "var(--qw-bg-canvas)" }}
      >
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                className="text-[20px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--qw-font-display)", color: "var(--qw-ink)" }}
              >
                {isZh ? "Qwen3 开源权重模型家族" : "Qwen3 Open-Weight Model Family"}
              </h2>
              <p className="mt-1 text-[13.5px]" style={{ color: "var(--qw-ink-muted)" }}>
                {isZh
                  ? "遵循 Apache-2.0 许可协议，支持百炼 DashScope 云端托管与本地 vLLM / Ollama 私有部署"
                  : "Apache-2.0 open weights ready for DashScope cloud serving or private vLLM and Ollama deployments"}
              </p>
            </div>
            <QwBadge tone="brand">
              <QwIcon icon={Terminal} size="xs" />
              <span>Apache-2.0 Open Weights</span>
            </QwBadge>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QW_MODELS.map((model) => {
              const isSelected = model.id === selectedModelId;
              return (
                <div
                  key={model.id}
                  className="flex flex-col justify-between space-y-4 p-4"
                  style={{
                    borderRadius: "var(--qw-radius-lg)",
                    backgroundColor: isSelected ? "var(--qw-primary-soft)" : "var(--qw-bg-surface)",
                    border: `1px solid ${
                      isSelected ? "var(--qw-primary-border)" : "var(--qw-border)"
                    }`,
                  }}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div
                          className="text-[15.5px] font-semibold tracking-[-0.015em]"
                          style={{ color: "var(--qw-ink)" }}
                        >
                          {model.name}
                        </div>
                        <div
                          className="font-mono text-[11px]"
                          style={{ color: "var(--qw-ink-muted)" }}
                        >
                          {model.activeParams}
                        </div>
                      </div>
                      <QwBadge tone={isSelected ? "brand" : "neutral"}>
                        {model.contextWindow}
                      </QwBadge>
                    </div>

                    <p
                      className="text-[12.5px] leading-[1.6]"
                      style={{ color: "var(--qw-ink-secondary)" }}
                    >
                      {model.note[viewLang]}
                    </p>
                  </div>

                  <div
                    className="flex items-center justify-between border-t pt-3"
                    style={{ borderColor: "var(--qw-border)" }}
                  >
                    <span
                      className="font-mono text-[11px]"
                      style={{ color: "var(--qw-ink-muted)" }}
                    >
                      {model.license}
                    </span>
                    <QwButton
                      variant={isSelected ? "primary" : "outline"}
                      size="sm"
                      pill
                      onClick={() => handleSelectModel(model.id)}
                    >
                      {isSelected ? (isZh ? "已选用" : "Active") : isZh ? "切换" : "Select"}
                    </QwButton>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
