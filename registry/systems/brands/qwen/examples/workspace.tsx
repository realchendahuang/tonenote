import {
  BarChart3,
  Check,
  Code2,
  Copy,
  Cpu,
  FormInput,
  GitFork,
  Monitor,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  QwBadge,
  QwButton,
  QwIcon,
  QwThinkingBudgetSlider,
  QwenPrismMark,
  type QwThinkingBudget,
} from "../primitives";

type StudioTemplateId = "metrics" | "algorithm" | "form";
type ViewportMode = "desktop" | "mobile";
type RuntimeTarget = "dashscope" | "vllm" | "ollama";

interface TemplateSpec {
  id: StudioTemplateId;
  fileName: string;
  modelTag: string;
  label: { zh: string; en: string };
  summary: { zh: string; en: string };
  code: string;
}

const STUDIO_TEMPLATES: TemplateSpec[] = [
  {
    id: "metrics",
    fileName: "metrics-hud.html",
    modelTag: "Qwen3-Coder",
    label: { zh: "实时指标仪", en: "Live Metrics HUD" },
    summary: {
      zh: "面向推理服务的实时吞吐与告警阈值监控卡片",
      en: "Real-time inference throughput and latency threshold monitor",
    },
    code: `<section class="metrics-hud" data-engine="qwen3-coder">
  <header class="hud-bar">
    <h3>DashScope Cluster · East-1</h3>
    <span class="status">99.98% SLA</span>
  </header>
  <div class="kpi-row">
    <div class="kpi"><em>Tokens / s</em><strong>5,240</strong></div>
    <div class="kpi"><em>P95 TTFT</em><strong>188 ms</strong></div>
    <div class="kpi"><em>GPU Util</em><strong>84%</strong></div>
  </div>
  <div class="threshold-bars" data-warn="80"></div>
</section>`,
  },
  {
    id: "algorithm",
    fileName: "quicksort-viz.tsx",
    modelTag: "QwQ-Thinking",
    label: { zh: "算法可视化", en: "Algorithm Visualizer" },
    summary: {
      zh: "交互式分区排序演进视图，支持单步高亮基准元素",
      en: "Interactive partition sort stepper with live pivot highlights",
    },
    code: `export function partitionStep(arr: number[], step: number) {
  const next = [...arr];
  const i = step % (next.length - 1);
  if (next[i] > next[i + 1]) {
    [next[i], next[i + 1]] = [next[i + 1], next[i]];
  }
  return { array: next, activeIndex: i, swapped: next[i] !== arr[i] };
}`,
  },
  {
    id: "form",
    fileName: "onboarding-form.html",
    modelTag: "Qwen3-Max",
    label: { zh: "表单生成器", en: "Form Builder" },
    summary: {
      zh: "勾选字段 Schema 实时编排并预览可提交表单",
      en: "Toggle schema fields to compose and test a live form",
    },
    code: `export const workspaceFormSchema = [
  { id: "org", label: "Organization", required: true },
  { id: "email", label: "Developer Email", type: "email" },
  { id: "region", label: "DashScope Region", options: ["cn-beijing", "intl"] },
  { id: "webhook", label: "Artifact Webhook URL", optional: true }
];`,
  },
];

const INITIAL_ARRAY = [68, 34, 92, 46, 80, 28, 60];

export default function QwenArtifactsStudio({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [templateId, setTemplateId] = React.useState<StudioTemplateId>("metrics");
  const [viewport, setViewport] = React.useState<ViewportMode>("desktop");
  const [copied, setCopied] = React.useState(false);

  // Thinking budget & DashScope / Open-Weight deployment parameters
  const [budget, setBudget] = React.useState<QwThinkingBudget>(16);
  const [temperature, setTemperature] = React.useState(0.3);
  const [runtime, setRuntime] = React.useState<RuntimeTarget>("dashscope");

  // Interactive Template 1: Metrics HUD
  const [hudWindow, setHudWindow] = React.useState<"15M" | "1H" | "24H">("1H");
  const [alertLine, setAlertLine] = React.useState(78);

  // Interactive Template 2: Algorithm Visualizer
  const [bars, setBars] = React.useState<number[]>(INITIAL_ARRAY);
  const [cursor, setCursor] = React.useState<number>(0);
  const [swaps, setSwaps] = React.useState<number>(0);

  // Interactive Template 3: Form Builder
  const [fields, setFields] = React.useState({
    email: true,
    region: true,
    quota: true,
    webhook: false,
  });
  const [formSubmitted, setFormSubmitted] = React.useState(false);

  const activeTemplate =
    STUDIO_TEMPLATES.find((t) => t.id === templateId) ?? STUDIO_TEMPLATES[0];

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(activeTemplate.code).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1300);
  };

  const stepSort = () => {
    setBars((prev) => {
      const next = [...prev];
      const idx = cursor % (next.length - 1);
      if (next[idx] > next[idx + 1]) {
        const tmp = next[idx];
        next[idx] = next[idx + 1];
        next[idx + 1] = tmp;
        setSwaps((s) => s + 1);
      }
      return next;
    });
    setCursor((c) => (c + 1) % (INITIAL_ARRAY.length - 1));
  };

  const resetSort = () => {
    setBars(INITIAL_ARRAY);
    setCursor(0);
    setSwaps(0);
  };

  const deployCommand =
    runtime === "dashscope"
      ? `curl https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions -d '{"model":"qwen3-coder-480b","thinking_budget":${budget * 1024},"temperature":${temperature}}'`
      : runtime === "vllm"
        ? `vllm serve Qwen/Qwen3-Coder-30B-A3B-Instruct --enable-reasoning --max-model-len 131072`
        : `ollama run qwen3:32b --num-ctx 65536`;

  const hudSeries =
    hudWindow === "15M"
      ? [62, 74, 83, 71, 88, 69, 77]
      : hudWindow === "1H"
        ? [58, 66, 79, 85, 73, 81, 68]
        : [49, 60, 72, 68, 84, 76, 70];

  return (
    <div
      className="flex min-h-[720px] flex-col"
      style={{
        backgroundColor: "var(--qw-bg-canvas)",
        color: "var(--qw-ink)",
        fontFamily: "var(--qw-font-sans)",
      }}
    >
      {/* Top Studio Workbench Toolbar */}
      <header
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
        style={{
          backgroundColor: "var(--qw-bg-elevated)",
          borderColor: "var(--qw-border)",
        }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span style={{ color: "var(--qw-primary)" }}>
              <QwenPrismMark className="h-5 w-5" />
            </span>
            <span
              className="text-[15px] font-semibold tracking-[-0.02em]"
              style={{ fontFamily: "var(--qw-font-display)" }}
            >
              {isZh ? "Qwen Artifacts 工坊" : "Qwen Artifacts Studio"}
            </span>
          </div>

          {/* Selectable Qwen3-Coder Templates */}
          <nav
            className="flex flex-wrap items-center gap-1.5"
            aria-label={isZh ? "选择模板" : "Select template"}
          >
            {STUDIO_TEMPLATES.map((tpl) => {
              const active = tpl.id === templateId;
              const IconComp =
                tpl.id === "metrics" ? BarChart3 : tpl.id === "algorithm" ? GitFork : FormInput;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => {
                    setTemplateId(tpl.id);
                    setFormSubmitted(false);
                  }}
                  className="qw-control inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-[12.5px] font-medium"
                  style={{
                    borderRadius: "var(--qw-radius-pill)",
                    backgroundColor: active ? "var(--qw-primary-soft)" : "var(--qw-bg-surface)",
                    border: `1px solid ${active ? "var(--qw-primary-border)" : "var(--qw-border)"}`,
                    color: active ? "var(--qw-primary-text)" : "var(--qw-ink-secondary)",
                  }}
                >
                  <QwIcon icon={IconComp} size="xs" />
                  <span>{tpl.label[locale]}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Viewport Toggle (Desktop / Mobile) & Copy Action */}
        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center p-0.5 text-[12px]"
            style={{
              borderRadius: "var(--qw-radius-sm)",
              backgroundColor: "var(--qw-bg-surface)",
              border: "1px solid var(--qw-border)",
            }}
          >
            {(
              [
                { id: "desktop", icon: Monitor, zh: "桌面", en: "Desktop" },
                { id: "mobile", icon: Smartphone, zh: "移动", en: "Mobile" },
              ] as const
            ).map((vp) => {
              const active = viewport === vp.id;
              return (
                <button
                  key={vp.id}
                  type="button"
                  onClick={() => setViewport(vp.id)}
                  className="qw-control inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 font-medium"
                  style={{
                    borderRadius: "6px",
                    backgroundColor: active ? "var(--qw-bg-elevated)" : "transparent",
                    color: active ? "var(--qw-primary-text)" : "var(--qw-ink-muted)",
                    boxShadow: active ? "var(--qw-shadow-card)" : "none",
                  }}
                >
                  <QwIcon icon={vp.icon} size="xs" />
                  <span>{isZh ? vp.zh : vp.en}</span>
                </button>
              );
            })}
          </div>

          <QwButton variant="outline" size="sm" onClick={handleCopyCode}>
            <QwIcon icon={copied ? Check : Copy} size="xs" />
            <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制代码" : "Copy"}</span>
          </QwButton>
        </div>
      </header>

      {/* Main Split Code + Live Interactive Preview Body */}
      <div className="grid min-h-0 flex-1 pb-24 lg:grid-cols-[1.02fr_0.98fr]">
        {/* Left Column: Code Pane + Thinking Budget & DashScope Deployment Params */}
        <div
          className="flex min-w-0 flex-col gap-5 border-b p-4 sm:p-6 lg:border-r lg:border-b-0"
          style={{ borderColor: "var(--qw-border)" }}
        >
          {/* Code Card */}
          <div
            className="overflow-hidden border"
            style={{
              borderRadius: "var(--qw-radius-md)",
              borderColor: "var(--qw-border)",
              backgroundColor: "var(--qw-bg-code)",
            }}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2 text-[12px]"
              style={{
                borderColor: "var(--qw-border)",
                backgroundColor: "var(--qw-bg-code-banner)",
                color: "var(--qw-ink-secondary)",
              }}
            >
              <div className="flex items-center gap-2">
                <QwIcon icon={Code2} size="xs" />
                <span className="font-mono font-medium" style={{ color: "var(--qw-ink)" }}>
                  {activeTemplate.fileName}
                </span>
              </div>
              <QwBadge tone="brand">{activeTemplate.modelTag}</QwBadge>
            </div>
            <pre
              className="overflow-x-auto p-4 text-[12.5px] leading-[1.65]"
              style={{ fontFamily: "var(--qw-font-mono)", color: "var(--qw-ink)" }}
            >
              <code>{activeTemplate.code}</code>
            </pre>
          </div>

          {/* Thinking-Budget & DashScope / Open-Weight Deployment Panel */}
          <div
            className="space-y-4 p-4"
            style={{
              borderRadius: "var(--qw-radius-lg)",
              backgroundColor: "var(--qw-bg-sidebar)",
              border: "1px solid var(--qw-border)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span style={{ color: "var(--qw-primary-text)" }}>
                  <QwIcon icon={SlidersHorizontal} size="sm" />
                </span>
                <h2 className="text-[13.5px] font-semibold">
                  {isZh ? "Qwen3 / DashScope 生成与部署参数" : "Qwen3 & DashScope Parameters"}
                </h2>
              </div>
              <QwBadge tone="success">Apache-2.0</QwBadge>
            </div>

            <QwThinkingBudgetSlider locale={locale} value={budget} onChange={setBudget} />

            {/* Temperature + Runtime Target */}
            <div className="grid gap-3 sm:grid-cols-2">
              <label
                className="space-y-1.5 p-3"
                style={{
                  borderRadius: "var(--qw-radius-md)",
                  backgroundColor: "var(--qw-bg-elevated)",
                  border: "1px solid var(--qw-border)",
                }}
              >
                <div className="flex items-center justify-between text-[12px]">
                  <span style={{ color: "var(--qw-ink-secondary)" }}>Temperature</span>
                  <span className="qw-tabular font-mono font-semibold">{temperature.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full cursor-pointer"
                  style={{ accentColor: "var(--qw-primary)" }}
                />
              </label>

              <div
                className="space-y-1.5 p-3"
                style={{
                  borderRadius: "var(--qw-radius-md)",
                  backgroundColor: "var(--qw-bg-elevated)",
                  border: "1px solid var(--qw-border)",
                }}
              >
                <div className="flex items-center justify-between text-[12px]">
                  <span style={{ color: "var(--qw-ink-secondary)" }}>
                    {isZh ? "目标运行时" : "Runtime"}
                  </span>
                  <QwIcon icon={Cpu} size="xs" />
                </div>
                <div className="grid grid-cols-3 gap-1">
                  {(
                    [
                      { id: "dashscope", label: "DashScope" },
                      { id: "vllm", label: "vLLM" },
                      { id: "ollama", label: "Ollama" },
                    ] as const
                  ).map((rt) => (
                    <button
                      key={rt.id}
                      type="button"
                      onClick={() => setRuntime(rt.id)}
                      className="qw-control cursor-pointer py-1 font-mono text-[11px] font-medium"
                      style={{
                        borderRadius: "6px",
                        backgroundColor:
                          runtime === rt.id ? "var(--qw-primary)" : "var(--qw-bg-surface)",
                        color:
                          runtime === rt.id ? "var(--qw-primary-fg)" : "var(--qw-ink-secondary)",
                      }}
                    >
                      {rt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="overflow-x-auto p-3 font-mono text-[11.5px] leading-[1.55]"
              style={{
                borderRadius: "var(--qw-radius-sm)",
                backgroundColor: "var(--qw-bg-code)",
                border: "1px solid var(--qw-border)",
                color: "var(--qw-ink-secondary)",
              }}
            >
              <code>{deployCommand}</code>
            </div>
          </div>
        </div>

        {/* Right Column: Live Interactive Preview Stage */}
        <div
          className="flex min-w-0 flex-col p-4 sm:p-6"
          style={{ backgroundColor: "var(--qw-bg-sidebar)" }}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--qw-success)" }}
              />
              <span className="text-[12.5px] font-medium" style={{ color: "var(--qw-ink)" }}>
                {isZh ? "实时交互预览画布" : "Live Interactive Preview"}
              </span>
              <span className="text-[12px]" style={{ color: "var(--qw-ink-muted)" }}>
                · {activeTemplate.summary[locale]}
              </span>
            </div>
            <QwBadge tone="neutral">
              {viewport === "desktop" ? (isZh ? "桌面视口" : "Desktop") : isZh ? "移动视口" : "Mobile"}
            </QwBadge>
          </div>

          {/* Responsive Preview Frame */}
          <div className="flex flex-1 items-start justify-center">
            <div
              className={`qw-msg-in w-full overflow-hidden border transition-all duration-200 ${
                viewport === "mobile" ? "max-w-[360px]" : "max-w-full"
              }`}
              style={{
                borderRadius: "var(--qw-radius-lg)",
                borderColor: "var(--qw-border)",
                backgroundColor: "var(--qw-bg-elevated)",
                boxShadow: "var(--qw-shadow-card)",
              }}
            >
              {/* Mock Preview Browser Header */}
              <div
                className="flex items-center justify-between border-b px-4 py-2.5"
                style={{
                  borderColor: "var(--qw-border)",
                  backgroundColor: "var(--qw-bg-surface)",
                }}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: "var(--qw-border-strong)" }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: "var(--qw-border-strong)" }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: "var(--qw-primary)" }}
                  />
                </div>
                <span className="font-mono text-[11px]" style={{ color: "var(--qw-ink-muted)" }}>
                  sandbox://qwen/{activeTemplate.fileName}
                </span>
                <QwIcon icon={Sparkles} size="xs" />
              </div>

              {/* Template 1: Live Metrics HUD */}
              {templateId === "metrics" ? (
                <div className="space-y-4 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-[15px] font-semibold">
                        {isZh ? "DashScope 华东推理节点" : "DashScope East-1 Node"}
                      </div>
                      <div className="text-[12px]" style={{ color: "var(--qw-ink-muted)" }}>
                        {isZh ? "调节下方告警阈值线观察超限高亮" : "Drag threshold slider to flag peaks"}
                      </div>
                    </div>
                    <div
                      className="inline-flex items-center p-0.5 font-mono text-[11px]"
                      style={{
                        borderRadius: "var(--qw-radius-sm)",
                        backgroundColor: "var(--qw-bg-surface)",
                        border: "1px solid var(--qw-border)",
                      }}
                    >
                      {(["15M", "1H", "24H"] as const).map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setHudWindow(w)}
                          className="qw-control cursor-pointer px-2 py-0.5 font-medium"
                          style={{
                            borderRadius: "6px",
                            backgroundColor: hudWindow === w ? "var(--qw-primary)" : "transparent",
                            color: hudWindow === w ? "var(--qw-primary-fg)" : "var(--qw-ink-muted)",
                          }}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="qw-tabular grid grid-cols-3 gap-2.5">
                    {[
                      { k: "TPS", v: hudWindow === "15M" ? "5,410" : hudWindow === "1H" ? "5,240" : "4,890" },
                      { k: "TTFT P95", v: hudWindow === "15M" ? "181ms" : hudWindow === "1H" ? "188ms" : "204ms" },
                      { k: "SLA", v: "99.98%" },
                    ].map((stat) => (
                      <div
                        key={stat.k}
                        className="p-3"
                        style={{
                          borderRadius: "var(--qw-radius-md)",
                          backgroundColor: "var(--qw-bg-surface)",
                          border: "1px solid var(--qw-border)",
                        }}
                      >
                        <div className="font-mono text-[10.5px]" style={{ color: "var(--qw-ink-muted)" }}>
                          {stat.k}
                        </div>
                        <div className="mt-0.5 font-mono text-[16px] font-semibold">{stat.v}</div>
                      </div>
                    ))}
                  </div>

                  {/* Bar Telemetry with Live Alert Line */}
                  <div
                    className="relative space-y-3 p-4"
                    style={{
                      borderRadius: "var(--qw-radius-md)",
                      backgroundColor: "var(--qw-bg-surface)",
                      border: "1px solid var(--qw-border)",
                    }}
                  >
                    <div className="flex items-center justify-between text-[12px]">
                      <span style={{ color: "var(--qw-ink-secondary)" }}>
                        {isZh ? "GPU 利用率分布" : "GPU Utilization"}
                      </span>
                      <span className="qw-tabular font-mono" style={{ color: "var(--qw-warning-ink)" }}>
                        {isZh ? `告警线 ${alertLine}%` : `Alert ${alertLine}%`}
                      </span>
                    </div>
                    <div className="relative flex h-32 items-end gap-2 pt-2">
                      <div
                        className="pointer-events-none absolute right-0 left-0 border-t border-dashed"
                        style={{
                          bottom: `${alertLine}%`,
                          borderColor: "var(--qw-warning)",
                        }}
                      />
                      {hudSeries.map((val, idx) => {
                        const over = val >= alertLine;
                        return (
                          <div key={idx} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                            <span
                              className="w-full transition-all duration-200"
                              style={{
                                height: `${val}%`,
                                borderRadius: "6px 6px 2px 2px",
                                backgroundColor: over ? "var(--qw-warning)" : "var(--qw-primary)",
                              }}
                            />
                            <span className="font-mono text-[10px]" style={{ color: "var(--qw-ink-muted)" }}>
                              G{idx + 1}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={95}
                      value={alertLine}
                      aria-label={isZh ? "告警阈值" : "Alert threshold"}
                      onChange={(e) => setAlertLine(Number(e.target.value))}
                      className="w-full cursor-pointer"
                      style={{ accentColor: "var(--qw-primary)" }}
                    />
                  </div>
                </div>
              ) : templateId === "algorithm" ? (
                /* Template 2: Algorithm Visualizer */
                <div className="space-y-4 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-[15px] font-semibold">
                        {isZh ? "相邻交换排序单步演进" : "Adjacent Partition Stepper"}
                      </div>
                      <div className="qw-tabular text-[12px]" style={{ color: "var(--qw-ink-muted)" }}>
                        {isZh
                          ? `当前比较索引 [${cursor}, ${cursor + 1}] · 已交换 ${swaps} 次`
                          : `Comparing [${cursor}, ${cursor + 1}] · Swaps: ${swaps}`}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <QwButton variant="primary" size="sm" onClick={stepSort}>
                        <QwIcon icon={Play} size="xs" />
                        <span>{isZh ? "单步执行" : "Step"}</span>
                      </QwButton>
                      <QwButton variant="outline" size="sm" onClick={resetSort}>
                        <QwIcon icon={RotateCcw} size="xs" />
                        <span>{isZh ? "重置" : "Reset"}</span>
                      </QwButton>
                    </div>
                  </div>

                  <div
                    className="flex h-44 items-end gap-2.5 p-4"
                    style={{
                      borderRadius: "var(--qw-radius-md)",
                      backgroundColor: "var(--qw-bg-surface)",
                      border: "1px solid var(--qw-border)",
                    }}
                  >
                    {bars.map((val, idx) => {
                      const active = idx === cursor || idx === cursor + 1;
                      return (
                        <div key={idx} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                          <span
                            className="qw-tabular font-mono text-[11px] font-semibold"
                            style={{
                              color: active ? "var(--qw-primary-text)" : "var(--qw-ink-muted)",
                            }}
                          >
                            {val}
                          </span>
                          <div
                            className="w-full transition-all duration-200"
                            style={{
                              height: `${val}%`,
                              borderRadius: "8px 8px 3px 3px",
                              backgroundColor: active
                                ? "var(--qw-primary)"
                                : "var(--qw-primary-border)",
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Template 3: Live Form Builder */
                <div className="space-y-4 p-5">
                  <div className="space-y-2">
                    <div className="text-[14.5px] font-semibold">
                      {isZh ? "动态字段 Schema 勾选" : "Schema Field Toggles"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { k: "email", zh: "开发者邮箱", en: "Developer Email" },
                          { k: "region", zh: "百炼地域", en: "DashScope Region" },
                          { k: "quota", zh: "Token 配额", en: "Token Quota" },
                          { k: "webhook", zh: "Webhook 回调", en: "Webhook URL" },
                        ] as const
                      ).map((f) => {
                        const on = fields[f.k];
                        return (
                          <button
                            key={f.k}
                            type="button"
                            aria-pressed={on}
                            onClick={() =>
                              setFields((prev) => ({ ...prev, [f.k]: !prev[f.k] }))
                            }
                            className="qw-control cursor-pointer px-2.5 py-1 text-[12px] font-medium"
                            style={{
                              borderRadius: "var(--qw-radius-pill)",
                              backgroundColor: on
                                ? "var(--qw-primary-soft)"
                                : "var(--qw-bg-surface)",
                              border: `1px solid ${
                                on ? "var(--qw-primary-border)" : "var(--qw-border)"
                              }`,
                              color: on ? "var(--qw-primary-text)" : "var(--qw-ink-secondary)",
                            }}
                          >
                            {on ? "✓ " : "+ "}
                            {isZh ? f.zh : f.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFormSubmitted(true);
                    }}
                    className="space-y-3 border-t pt-4"
                    style={{ borderColor: "var(--qw-border)" }}
                  >
                    <div className="space-y-1">
                      <label className="text-[12px] font-medium" style={{ color: "var(--qw-ink)" }}>
                        {isZh ? "团队名称" : "Workspace Name"}
                      </label>
                      <input
                        type="text"
                        defaultValue="Qwen3 Artifacts Lab"
                        className="h-9 w-full px-3 text-[13px] focus:outline-none"
                        style={{
                          borderRadius: "var(--qw-radius-sm)",
                          backgroundColor: "var(--qw-bg-surface)",
                          border: "1px solid var(--qw-border)",
                          color: "var(--qw-ink)",
                        }}
                      />
                    </div>

                    {fields.email ? (
                      <div className="space-y-1">
                        <label className="text-[12px] font-medium" style={{ color: "var(--qw-ink)" }}>
                          {isZh ? "开发者邮箱" : "Developer Email"}
                        </label>
                        <input
                          type="email"
                          defaultValue="eng@qwen-team.dev"
                          className="h-9 w-full px-3 text-[13px] focus:outline-none"
                          style={{
                            borderRadius: "var(--qw-radius-sm)",
                            backgroundColor: "var(--qw-bg-surface)",
                            border: "1px solid var(--qw-border)",
                            color: "var(--qw-ink)",
                          }}
                        />
                      </div>
                    ) : null}

                    {fields.region ? (
                      <div className="space-y-1">
                        <label className="text-[12px] font-medium" style={{ color: "var(--qw-ink)" }}>
                          {isZh ? "部署地域" : "Region"}
                        </label>
                        <select
                          className="h-9 w-full px-3 text-[13px] focus:outline-none"
                          style={{
                            borderRadius: "var(--qw-radius-sm)",
                            backgroundColor: "var(--qw-bg-surface)",
                            border: "1px solid var(--qw-border)",
                            color: "var(--qw-ink)",
                          }}
                        >
                          <option value="cn-beijing">cn-beijing (DashScope)</option>
                          <option value="intl">ap-southeast-1 (Intl)</option>
                          <option value="local">localhost (vLLM)</option>
                        </select>
                      </div>
                    ) : null}

                    {fields.quota ? (
                      <div className="space-y-1">
                        <label className="text-[12px] font-medium" style={{ color: "var(--qw-ink)" }}>
                          {isZh ? "月度配额档位" : "Monthly Token Tier"}
                        </label>
                        <input
                          type="text"
                          defaultValue="50M tokens / mo"
                          className="h-9 w-full px-3 font-mono text-[12.5px] focus:outline-none"
                          style={{
                            borderRadius: "var(--qw-radius-sm)",
                            backgroundColor: "var(--qw-bg-surface)",
                            border: "1px solid var(--qw-border)",
                            color: "var(--qw-ink)",
                          }}
                        />
                      </div>
                    ) : null}

                    {fields.webhook ? (
                      <div className="space-y-1">
                        <label className="text-[12px] font-medium" style={{ color: "var(--qw-ink)" }}>
                          Webhook URL
                        </label>
                        <input
                          type="url"
                          placeholder="https://hooks.example.com/qwen"
                          className="h-9 w-full px-3 font-mono text-[12.5px] focus:outline-none"
                          style={{
                            borderRadius: "var(--qw-radius-sm)",
                            backgroundColor: "var(--qw-bg-surface)",
                            border: "1px solid var(--qw-border)",
                            color: "var(--qw-ink)",
                          }}
                        />
                      </div>
                    ) : null}

                    <QwButton type="submit" variant="primary" className="w-full">
                      {formSubmitted
                        ? isZh
                          ? "已验证提交（预览态）"
                          : "Validated Submit (Preview)"
                        : isZh
                          ? "提交申请"
                          : "Submit Form"}
                    </QwButton>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
