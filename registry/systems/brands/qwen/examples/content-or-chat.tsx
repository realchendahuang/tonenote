import {
  Check,
  Code2,
  Copy,
  Eye,
  Layers,
  Maximize2,
  MessageSquarePlus,
  Minimize2,
  PanelLeft,
  PanelRight,
  Paperclip,
  Play,
  RotateCcw,
  ThumbsDown,
  ThumbsUp,
  X,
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

type ArtifactKind = "kpi-hud" | "rate-limiter" | "dp-grid" | "custom";

interface ArtifactPayload {
  id: string;
  kind: ArtifactKind;
  version: string;
  fileName: string;
  language: string;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  code: string;
  customSummary?: string;
}

interface RichSegment {
  type: "text" | "bold" | "code";
  value: string;
}

interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  segments: { zh: RichSegment[]; en: RichSegment[] };
  budgetK?: QwThinkingBudget;
  usedTokens?: number;
  thoughtSec?: number;
  thoughtSteps?: { zh: string[]; en: string[] };
  artifact?: ArtifactPayload;
}

interface ThreadSpec {
  id: string;
  group: "today" | "week";
  modelId: QwModelId;
  title: { zh: string; en: string };
  turns: ChatTurn[];
}

const KPI_ARTIFACT: ArtifactPayload = {
  id: "art-kpi-hud",
  kind: "kpi-hud",
  version: "v2",
  fileName: "qwen-cluster-hud.html",
  language: "HTML",
  title: { zh: "Qwen3 推理集群实时看板", en: "Qwen3 Cluster Telemetry HUD" },
  subtitle: { zh: "交互式 HTML · 支持时间窗筛选与分片检视", en: "Interactive HTML · Range filters & shard inspect" },
  code: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <title>Qwen3 Telemetry HUD</title>
  <style>
    :root { --qw-primary: #615ced; --qw-bg-sidebar: #f7f8fc; --qw-ink: #14151f; }
    body { font-family: Inter, sans-serif; background: var(--qw-bg-sidebar); color: var(--qw-ink); }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .bar { background: var(--qw-primary); border-radius: 6px 6px 0 0; transition: height .2s; }
  </style>
</head>
<body>
  <section id="hud" data-range="24h">
    <header class="hud-top">
      <strong>Qwen3-Max Inference Cluster</strong>
      <span class="pill">256K Context · Healthy</span>
    </header>
    <div class="grid">
      <article><span>Throughput</span><strong>4,820 tok/s</strong></article>
      <article><span>TTFT P95</span><strong>214 ms</strong></article>
      <article><span>Prefix Cache</span><strong>91.4%</strong></article>
    </div>
  </section>
</body>
</html>`,
};

const LIMITER_ARTIFACT: ArtifactPayload = {
  id: "art-rate-limiter",
  kind: "rate-limiter",
  version: "v1",
  fileName: "token-bucket-sim.tsx",
  language: "TSX",
  title: { zh: "异步令牌桶背压模拟器", en: "Async Token-Bucket Simulator" },
  subtitle: { zh: "Qwen3-Coder 生成 · 可实时触发突发流量", en: "Built by Qwen3-Coder · Live burst simulation" },
  code: `export class AsyncTokenBucket {
  private tokens: number;
  private lastRefill = performance.now();

  constructor(
    private readonly capacity: number,
    private readonly refillPerSec: number
  ) {
    this.tokens = capacity;
  }

  public tryAcquire(cost = 1): boolean {
    const now = performance.now();
    const elapsed = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillPerSec);
    this.lastRefill = now;
    if (this.tokens < cost) return false;
    this.tokens -= cost;
    return true;
  }
}`,
};

const DP_ARTIFACT: ArtifactPayload = {
  id: "art-dp-grid",
  kind: "dp-grid",
  version: "v1",
  fileName: "edit-distance-matrix.html",
  language: "HTML",
  title: { zh: "编辑距离状态转移可视化", en: "Edit Distance DP Matrix" },
  subtitle: { zh: "QwQ-Thinking 推导 · 点击单元格查看转移来源", en: "QwQ-Thinking proof · Click cells to inspect transitions" },
  code: `export function buildEditMatrix(a: string, b: string): number[][] {
  const dp = Array.from({ length: a.length + 1 }, () =>
    Array<number>(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp;
}`,
};

const INITIAL_THREADS: ThreadSpec[] = [
  {
    id: "thread-kpi",
    group: "today",
    modelId: "qwen3-max",
    title: { zh: "推理集群实时指标看板 Artifact", en: "Cluster Telemetry HUD Artifact" },
    turns: [
      {
        id: "u1",
        role: "user",
        segments: {
          zh: [
            {
              type: "text",
              value: "帮我生成一个可交互的 Qwen3 推理集群实时指标看板 HTML，支持切换时间区间并查看分片吞吐。",
            },
          ],
          en: [
            {
              type: "text",
              value: "Build an interactive Qwen3 inference cluster telemetry HTML dashboard with range filters and shard inspection.",
            },
          ],
        },
      },
      {
        id: "a1",
        role: "assistant",
        budgetK: 16,
        usedTokens: 1840,
        thoughtSec: 3.9,
        thoughtSteps: {
          zh: [
            "分析需求：需要在单个 HTML Artifact 内承载核心 KPI（TPS、TTFT P95、前缀缓存命中率）以及可交互时间窗柱状图。",
            "使用语义化变量与零外链样式，保证右侧分栏预览在亮色和暗色主题下都具备清晰的层级对比。",
          ],
          en: [
            "Scope a single-file HTML Artifact covering TPS, TTFT P95, prefix cache hit rate, and interactive range bars.",
            "Keep layout modular and self-contained so the adjacent Live Preview stays crisp in both light and dark modes.",
          ],
        },
        segments: {
          zh: [
            { type: "text", value: "已为你生成单文件交互看板 " },
            { type: "code", value: "qwen-cluster-hud.html" },
            { type: "text", value: "，核心包含 " },
            { type: "bold", value: "时间窗切换（1H / 6H / 24H）" },
            {
              type: "text",
              value: " 与可点击分片柱状图。点击下方 Artifact 卡片即可在右侧分栏中实时交互或切换源码视图。",
            },
          ],
          en: [
            { type: "text", value: "Generated the standalone dashboard " },
            { type: "code", value: "qwen-cluster-hud.html" },
            { type: "text", value: " featuring " },
            { type: "bold", value: "1H / 6H / 24H range controls" },
            {
              type: "text",
              value: " and clickable shard bars. Select the Artifact card below to sync the right-hand Live Preview and source panel.",
            },
          ],
        },
        artifact: KPI_ARTIFACT,
      },
    ],
  },
  {
    id: "thread-coder",
    group: "today",
    modelId: "qwen3-coder",
    title: { zh: "Qwen3-Coder 异步限流器重构", en: "Qwen3-Coder Async Limiter" },
    turns: [
      {
        id: "u2",
        role: "user",
        segments: {
          zh: [
            {
              type: "text",
              value: "用 Qwen3-Coder 写一个高精度 TypeScript 异步令牌桶，并附带可点击压测的交互模拟器。",
            },
          ],
          en: [
            {
              type: "text",
              value: "Use Qwen3-Coder to write a monotonic TypeScript token bucket plus an interactive burst simulator.",
            },
          ],
        },
      },
      {
        id: "a2",
        role: "assistant",
        budgetK: 16,
        usedTokens: 2290,
        thoughtSec: 4.4,
        thoughtSteps: {
          zh: [
            "使用 performance.now() 单调时钟计算令牌补充间隔，避免系统校时导致的负数增量。",
            "在右侧预览中提供单次请求与突发 5 并发按钮，直观验证限流拦截边界。",
          ],
          en: [
            "Compute refill intervals via performance.now() to remain immune to wall-clock adjustments.",
            "Expose single-request and 5x burst buttons inside the live preview to verify admission boundaries.",
          ],
        },
        segments: {
          zh: [
            { type: "text", value: "已完成 " },
            { type: "code", value: "AsyncTokenBucket" },
            { type: "text", value: " 重构，核心采用 " },
            { type: "bold", value: "懒惰补充（Lazy Refill）" },
            {
              type: "text",
              value: " 避免后台定时器常驻开销。可在右侧实时触发突发请求观察配额变化。",
            },
          ],
          en: [
            { type: "text", value: "Implemented " },
            { type: "code", value: "AsyncTokenBucket" },
            { type: "text", value: " with " },
            { type: "bold", value: "lazy monotonic refill" },
            {
              type: "text",
              value: " to eliminate background timer overhead. Trigger bursts directly inside the Live Preview pane.",
            },
          ],
        },
        artifact: LIMITER_ARTIFACT,
      },
    ],
  },
  {
    id: "thread-qwq",
    group: "week",
    modelId: "qwq-thinking",
    title: { zh: "QwQ-Thinking 动态规划矩阵推导", en: "QwQ-Thinking DP Matrix Proof" },
    turns: [
      {
        id: "u3",
        role: "user",
        segments: {
          zh: [
            {
              type: "text",
              value: "用 QwQ-Thinking 拆解字符串编辑距离的状态转移方程，并生成可点击单元格的矩阵演示。",
            },
          ],
          en: [
            {
              type: "text",
              value: "Derive the Levenshtein edit-distance recurrence with QwQ-Thinking and render an interactive DP matrix.",
            },
          ],
        },
      },
      {
        id: "a3",
        role: "assistant",
        budgetK: 32,
        usedTokens: 4120,
        thoughtSec: 6.7,
        thoughtSteps: {
          zh: [
            "定义子问题 dp[i][j] 为前缀 A[0..i) 变换到 B[0..j) 的最少编辑步数，边界为插入与删除长度。",
            "将字符串 QWEN 到 QWQ 的 5×4 矩阵渲染为可点击格点，高亮左上、上、左三向转移来源。",
          ],
          en: [
            "Define dp[i][j] as minimum edits transforming A[0..i) into B[0..j) with prefix-length base cases.",
            "Render the QWEN -> QWQ table as interactive cells highlighting diagonal, top, and left transitions.",
          ],
        },
        segments: {
          zh: [
            { type: "text", value: "状态转移由 " },
            { type: "bold", value: "替换 / 删除 / 插入" },
            { type: "text", value: " 三种操作取最小值构成，时间复杂度 " },
            { type: "code", value: "O(m × n)" },
            { type: "text", value: "。点击右侧任意矩阵单元可查看最优前驱路径。" },
          ],
          en: [
            { type: "text", value: "Each cell takes the minimum of " },
            { type: "bold", value: "substitute, delete, and insert" },
            { type: "text", value: " in " },
            { type: "code", value: "O(m × n)" },
            { type: "text", value: " time. Click any cell in the right preview to trace its optimal predecessor." },
          ],
        },
        artifact: DP_ARTIFACT,
      },
    ],
  },
];

function RenderSegments({ segments }: { segments: RichSegment[] }) {
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.type === "bold") {
          return (
            <strong key={idx} className="font-semibold" style={{ color: "var(--qw-ink)" }}>
              {seg.value}
            </strong>
          );
        }
        if (seg.type === "code") {
          return (
            <code
              key={idx}
              className="mx-0.5 px-1.5 py-0.5 text-[0.88em]"
              style={{
                fontFamily: "var(--qw-font-mono)",
                borderRadius: "6px",
                backgroundColor: "var(--qw-bg-subtle)",
                color: "var(--qw-ink)",
              }}
            >
              {seg.value}
            </code>
          );
        }
        return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
      })}
    </>
  );
}

/* Interactive Preview Renderer inside the Split Artifacts Panel */
function LiveArtifactPreview({
  artifact,
  locale,
}: {
  artifact: ArtifactPayload;
  locale: "zh" | "en";
}) {
  const isZh = locale === "zh";

  // State for KPI HUD preview
  const [range, setRange] = React.useState<"1H" | "6H" | "24H">("24H");
  const [selectedBar, setSelectedBar] = React.useState<number>(4);

  // State for Rate Limiter preview
  const [tokens, setTokens] = React.useState<number>(8);
  const [allowedCount, setAllowedCount] = React.useState<number>(12);
  const [rejectedCount, setRejectedCount] = React.useState<number>(1);

  // State for DP Matrix preview
  const [dpCell, setDpCell] = React.useState<[number, number]>([4, 3]);

  if (artifact.kind === "rate-limiter") {
    const sendRequests = (batch: number) => {
      let avail = tokens;
      let ok = 0;
      let drop = 0;
      for (let i = 0; i < batch; i++) {
        if (avail >= 1) {
          avail -= 1;
          ok += 1;
        } else {
          drop += 1;
        }
      }
      setTokens(avail);
      setAllowedCount((c) => c + ok);
      setRejectedCount((c) => c + drop);
    };

    return (
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[14px] font-semibold" style={{ color: "var(--qw-ink)" }}>
              {isZh ? "令牌桶实时状态" : "Live Token Bucket"}
            </div>
            <div className="text-[12px]" style={{ color: "var(--qw-ink-muted)" }}>
              {isZh ? "容量 10 令牌 · 点击模拟并发冲击" : "Capacity 10 tokens · Click to test bursts"}
            </div>
          </div>
          <QwBadge tone={tokens > 2 ? "success" : "warning"}>
            {tokens} / 10 {isZh ? "可用" : "avail"}
          </QwBadge>
        </div>

        {/* Visual token slots */}
        <div className="grid grid-cols-10 gap-1.5">
          {Array.from({ length: 10 }).map((_, idx) => {
            const filled = idx < tokens;
            return (
              <div
                key={idx}
                className="h-9 transition-all duration-150"
                style={{
                  borderRadius: "6px",
                  backgroundColor: filled ? "var(--qw-primary)" : "var(--qw-bg-subtle)",
                  border: `1px solid ${filled ? "var(--qw-primary)" : "var(--qw-border)"}`,
                }}
              />
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <QwButton variant="primary" size="sm" onClick={() => sendRequests(1)}>
            <QwIcon icon={Play} size="xs" />
            <span>{isZh ? "请求 ×1" : "Acquire ×1"}</span>
          </QwButton>
          <QwButton variant="soft" size="sm" onClick={() => sendRequests(4)}>
            <span>{isZh ? "突发 ×4" : "Burst ×4"}</span>
          </QwButton>
          <QwButton variant="outline" size="sm" onClick={() => setTokens((t) => Math.min(10, t + 4))}>
            <QwIcon icon={RotateCcw} size="xs" />
            <span>{isZh ? "补充 +4" : "Refill +4"}</span>
          </QwButton>
        </div>

        <div className="qw-tabular grid grid-cols-2 gap-3 pt-1">
          <div
            className="p-3"
            style={{
              borderRadius: "var(--qw-radius-md)",
              backgroundColor: "var(--qw-success-soft)",
            }}
          >
            <div className="text-[11.5px]" style={{ color: "var(--qw-success-ink)" }}>
              {isZh ? "放行请求" : "Admitted"}
            </div>
            <div
              className="mt-0.5 font-mono text-[19px] font-semibold"
              style={{ color: "var(--qw-success-ink)" }}
            >
              {allowedCount}
            </div>
          </div>
          <div
            className="p-3"
            style={{
              borderRadius: "var(--qw-radius-md)",
              backgroundColor: "var(--qw-danger-soft)",
            }}
          >
            <div className="text-[11.5px]" style={{ color: "var(--qw-danger-ink)" }}>
              {isZh ? "触发限流" : "Throttled"}
            </div>
            <div
              className="mt-0.5 font-mono text-[19px] font-semibold"
              style={{ color: "var(--qw-danger-ink)" }}
            >
              {rejectedCount}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (artifact.kind === "dp-grid") {
    const wordA = "QWEN";
    const wordB = "QWQ";
    const matrix = [
      [0, 1, 2, 3],
      [1, 0, 1, 2],
      [2, 1, 0, 1],
      [3, 2, 1, 1],
      [4, 3, 2, 2],
    ];
    const [selR, selC] = dpCell;
    const val = matrix[selR]?.[selC] ?? 0;

    return (
      <div className="space-y-4 p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[14px] font-semibold" style={{ color: "var(--qw-ink)" }}>
              QWEN → QWQ
            </div>
            <div className="text-[12px]" style={{ color: "var(--qw-ink-muted)" }}>
              {isZh ? "点击任意格点查看最小编辑步数" : "Click any cell to inspect edit distance"}
            </div>
          </div>
          <QwBadge tone="brand">
            dp[{selR}][{selC}] = {val}
          </QwBadge>
        </div>

        <div className="overflow-x-auto">
          <table className="qw-tabular w-full border-separate border-spacing-1.5 text-center font-mono text-[12.5px]">
            <thead>
              <tr>
                <th className="p-1 text-[11px]" style={{ color: "var(--qw-ink-muted)" }}>
                  #
                </th>
                {["∅", ...wordB.split("")].map((ch, idx) => (
                  <th
                    key={idx}
                    className="p-1 text-[11.5px] font-semibold"
                    style={{ color: "var(--qw-ink-secondary)" }}
                  >
                    {ch}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, r) => (
                <tr key={r}>
                  <td
                    className="p-1 text-[11.5px] font-semibold"
                    style={{ color: "var(--qw-ink-secondary)" }}
                  >
                    {r === 0 ? "∅" : wordA[r - 1]}
                  </td>
                  {row.map((cell, c) => {
                    const active = r === selR && c === selC;
                    const isPred =
                      (r === selR - 1 && c === selC - 1) ||
                      (r === selR - 1 && c === selC) ||
                      (r === selR && c === selC - 1);
                    return (
                      <td key={c}>
                        <button
                          type="button"
                          onClick={() => setDpCell([r, c])}
                          className="qw-control h-9 w-full cursor-pointer font-semibold"
                          style={{
                            borderRadius: "var(--qw-radius-sm)",
                            backgroundColor: active
                              ? "var(--qw-primary)"
                              : isPred
                                ? "var(--qw-primary-soft)"
                                : "var(--qw-bg-surface)",
                            color: active
                              ? "var(--qw-primary-fg)"
                              : isPred
                                ? "var(--qw-primary-text)"
                                : "var(--qw-ink)",
                            border: `1px solid ${
                              active || isPred ? "var(--qw-primary-border)" : "var(--qw-border)"
                            }`,
                          }}
                        >
                          {cell}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Default & Custom KPI HUD Interactive Preview
  const datasets: Record<"1H" | "6H" | "24H", { tps: string; ttft: string; cache: string; bars: number[] }> = {
    "1H": { tps: "5,140/s", ttft: "192 ms", cache: "93.1%", bars: [64, 78, 72, 88, 94, 85] },
    "6H": { tps: "4,960/s", ttft: "205 ms", cache: "92.0%", bars: [55, 68, 74, 82, 90, 79] },
    "24H": { tps: "4,820/s", ttft: "214 ms", cache: "91.4%", bars: [48, 62, 58, 80, 92, 86] },
  };
  const current = datasets[range];

  return (
    <div className="space-y-4 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[14px] font-semibold" style={{ color: "var(--qw-ink)" }}>
            {artifact.title[locale]}
          </div>
          <div className="text-[12px]" style={{ color: "var(--qw-ink-muted)" }}>
            {artifact.customSummary ?? (isZh ? "Qwen3-Max 生产集群 · 实时渲染" : "Qwen3-Max Prod Cluster · Live Render")}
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
          {(["1H", "6H", "24H"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className="qw-control cursor-pointer px-2 py-0.5 font-medium"
              style={{
                borderRadius: "6px",
                backgroundColor: range === r ? "var(--qw-primary)" : "transparent",
                color: range === r ? "var(--qw-primary-fg)" : "var(--qw-ink-muted)",
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="qw-tabular grid grid-cols-3 gap-2.5">
        {[
          { k: "TPS", v: current.tps, tone: "brand" as const },
          { k: "TTFT P95", v: current.ttft, tone: "neutral" as const },
          { k: "KV Cache", v: current.cache, tone: "success" as const },
        ].map((item) => (
          <div
            key={item.k}
            className="p-3"
            style={{
              borderRadius: "var(--qw-radius-md)",
              backgroundColor: "var(--qw-bg-surface)",
              border: "1px solid var(--qw-border)",
            }}
          >
            <div className="font-mono text-[10.5px]" style={{ color: "var(--qw-ink-muted)" }}>
              {item.k}
            </div>
            <div className="mt-1 font-mono text-[15px] font-semibold" style={{ color: "var(--qw-ink)" }}>
              {item.v}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Shard Bars */}
      <div
        className="space-y-2.5 p-3.5"
        style={{
          borderRadius: "var(--qw-radius-md)",
          backgroundColor: "var(--qw-bg-surface)",
          border: "1px solid var(--qw-border)",
        }}
      >
        <div className="flex items-center justify-between text-[11.5px]">
          <span style={{ color: "var(--qw-ink-secondary)" }}>
            {isZh ? "分片吞吐负载（点击柱条检视）" : "Shard Throughput (Click to Inspect)"}
          </span>
          <span className="qw-tabular font-mono font-medium" style={{ color: "var(--qw-primary-text)" }}>
            Shard #{selectedBar + 1} · {current.bars[selectedBar]}%
          </span>
        </div>
        <div className="flex h-28 items-end gap-2 pt-2">
          {current.bars.map((pct, idx) => {
            const active = idx === selectedBar;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Shard ${idx + 1}: ${pct}%`}
                onClick={() => setSelectedBar(idx)}
                className="qw-control flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-1"
              >
                <span
                  className="w-full transition-all duration-200"
                  style={{
                    height: `${pct}%`,
                    borderRadius: "6px 6px 2px 2px",
                    backgroundColor: active ? "var(--qw-primary)" : "var(--qw-primary-border)",
                  }}
                />
                <span className="font-mono text-[10px]" style={{ color: "var(--qw-ink-muted)" }}>
                  S{idx + 1}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function QwenChatWithArtifacts({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [threads, setThreads] = React.useState<ThreadSpec[]>(INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = React.useState<string>(INITIAL_THREADS[0].id);
  const [activeModelId, setActiveModelId] = React.useState<QwModelId>("qwen3-max");
  const [budget, setBudget] = React.useState<QwThinkingBudget>(16);
  const [draft, setDraft] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [votes, setVotes] = React.useState<Record<string, "up" | "down">>({});

  // Live Artifacts Split Preview Panel State
  const [panelOpen, setPanelOpen] = React.useState(true);
  const [panelExpanded, setPanelExpanded] = React.useState(false);
  const [panelMode, setPanelMode] = React.useState<"preview" | "code">("preview");
  const [activeArtifact, setActiveArtifact] = React.useState<ArtifactPayload>(KPI_ARTIFACT);

  const activeThread = threads.find((t) => t.id === activeThreadId) ?? threads[0];
  const switcherModels = QW_MODELS.filter((m) => m.id !== "qwen-vl");

  const handleSelectThread = (thread: ThreadSpec) => {
    setActiveThreadId(thread.id);
    setActiveModelId(thread.modelId);
    const lastArtifact = [...thread.turns].reverse().find((t) => t.artifact)?.artifact;
    if (lastArtifact) {
      setActiveArtifact(lastArtifact);
    }
  };

  const handleOpenArtifact = (artifact: ArtifactPayload) => {
    setActiveArtifact(artifact);
    setPanelOpen(true);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1400);
  };

  const handleNewChat = () => {
    const newId = `qw-chat-${Date.now()}`;
    const fresh: ThreadSpec = {
      id: newId,
      group: "today",
      modelId: activeModelId,
      title: { zh: "新对话", en: "New Chat" },
      turns: [],
    };
    setThreads((prev) => [fresh, ...prev]);
    setActiveThreadId(newId);
  };

  const handleSend = () => {
    const content = draft.trim();
    if (!content || streaming) return;

    const userTurn: ChatTurn = {
      id: `u-${Date.now()}`,
      role: "user",
      segments: {
        zh: [{ type: "text", value: content }],
        en: [{ type: "text", value: content }],
      },
    };
    setDraft("");
    setStreaming(true);
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              title: t.turns.length === 0 ? { zh: content.slice(0, 18), en: content.slice(0, 24) } : t.title,
              turns: [...t.turns, userTurn],
            }
          : t
      )
    );

    window.setTimeout(() => {
      const generatedArtifact: ArtifactPayload = {
        id: `art-${Date.now()}`,
        kind: "custom",
        version: "v1",
        fileName: "live-artifact.html",
        language: "HTML",
        title: {
          zh: content.length > 14 ? `${content.slice(0, 14)}… 实时预览` : `${content} 实时预览`,
          en: "Live Generated Artifact",
        },
        subtitle: {
          zh: `由 ${activeModelId} 生成 · 实时同步分栏`,
          en: `Generated by ${activeModelId} · Synced to split pane`,
        },
        customSummary: content,
        code: `<!-- Generated by ${activeModelId} (budget: ${budget}K tokens) -->\n<section class="qwen-artifact">\n  <h2>${content.replace(/[<>]/g, "")}</h2>\n  <div class="metrics">TPS: 5,140/s · TTFT: 192ms</div>\n</section>`,
      };

      const assistantTurn: ChatTurn = {
        id: `a-${Date.now()}`,
        role: "assistant",
        budgetK: budget,
        usedTokens: budget === 0 ? 0 : budget === 4 ? 780 : budget === 16 ? 1960 : 4820,
        thoughtSec: budget === 0 ? 0.5 : 3.2,
        thoughtSteps:
          budget > 0
            ? {
                zh: [
                  `解析新指令并匹配 ${activeModelId} 的代码生成路径，预算上限 ${budget}K tokens。`,
                  "构造单文件无依赖预览片段并直接推送至右侧 Live Artifacts 分栏。",
                ],
                en: [
                  `Routing prompt through ${activeModelId} within a ${budget}K token reasoning budget.`,
                  "Packaging a self-contained preview artifact and syncing it to the split panel.",
                ],
              }
            : undefined,
        segments: {
          zh: [
            { type: "text", value: "已按要求生成交互片段并同步到右侧 " },
            { type: "bold", value: "Live Artifacts 分栏" },
            { type: "text", value: "，你可以随时在渲染预览与源码之间切换。" },
          ],
          en: [
            { type: "text", value: "Generated and synced your interactive snippet to the " },
            { type: "bold", value: "Live Artifacts panel" },
            { type: "text", value: ". Toggle between Preview and Code at any time." },
          ],
        },
        artifact: generatedArtifact,
      };

      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThread.id ? { ...t, turns: [...t.turns, assistantTurn] } : t
        )
      );
      setActiveArtifact(generatedArtifact);
      setPanelOpen(true);
      setStreaming(false);
    }, 580);
  };

  return (
    <div
      className="flex min-h-[720px] w-full flex-col overflow-hidden lg:flex-row"
      style={{
        backgroundColor: "var(--qw-bg-canvas)",
        color: "var(--qw-ink)",
        fontFamily: "var(--qw-font-sans)",
      }}
    >
      {/* Left Lavender-Neutral Sidebar Rail */}
      {sidebarOpen && !panelExpanded ? (
        <aside
          className="hidden w-[236px] shrink-0 flex-col border-r p-3.5 xl:flex"
          style={{
            backgroundColor: "var(--qw-bg-sidebar)",
            borderColor: "var(--qw-border)",
          }}
        >
          <div className="mb-3.5 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span style={{ color: "var(--qw-primary)" }}>
                <QwenPrismMark className="h-5 w-5" />
              </span>
              <span
                className="text-[15.5px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--qw-font-display)", color: "var(--qw-ink)" }}
              >
                {isZh ? "通义千问" : "Qwen Chat"}
              </span>
            </div>
            <button
              type="button"
              aria-label={isZh ? "收起侧栏" : "Collapse sidebar"}
              onClick={() => setSidebarOpen(false)}
              className="qw-control inline-flex h-8 w-8 cursor-pointer items-center justify-center hover:opacity-80"
              style={{ borderRadius: "var(--qw-radius-sm)", color: "var(--qw-ink-secondary)" }}
            >
              <QwIcon icon={PanelLeft} size="sm" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleNewChat}
            className="qw-control mb-4 inline-flex h-9 w-full cursor-pointer items-center justify-center gap-2 text-[13px] font-medium hover:opacity-90"
            style={{
              borderRadius: "var(--qw-radius-pill)",
              backgroundColor: "var(--qw-primary-soft)",
              border: "1px solid var(--qw-primary-border)",
              color: "var(--qw-primary-text)",
            }}
          >
            <QwIcon icon={MessageSquarePlus} size="xs" />
            <span>{isZh ? "新建对话" : "New chat"}</span>
          </button>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-0.5">
            {(["today", "week"] as const).map((group) => {
              const items = threads.filter((t) => t.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="space-y-1">
                  <div
                    className="px-2.5 text-[11px] font-medium"
                    style={{ color: "var(--qw-ink-muted)" }}
                  >
                    {group === "today" ? (isZh ? "今天" : "Today") : isZh ? "近 7 天" : "Previous 7 Days"}
                  </div>
                  {items.map((thread) => {
                    const selected = thread.id === activeThread.id;
                    return (
                      <button
                        key={thread.id}
                        type="button"
                        onClick={() => handleSelectThread(thread)}
                        className="qw-control block w-full cursor-pointer truncate px-2.5 py-2 text-left text-[12.5px]"
                        style={{
                          borderRadius: "var(--qw-radius-sm)",
                          backgroundColor: selected ? "var(--qw-bg-hover)" : "transparent",
                          color: selected ? "var(--qw-ink)" : "var(--qw-ink-secondary)",
                          fontWeight: selected ? 500 : 400,
                        }}
                      >
                        {thread.title[locale]}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <div
            className="mt-3 flex items-center justify-between border-t pt-3 text-[11.5px]"
            style={{ borderColor: "var(--qw-border)", color: "var(--qw-ink-muted)" }}
          >
            <span>Qwen3 · Apache-2.0</span>
            <QwBadge tone="brand">256K</QwBadge>
          </div>
        </aside>
      ) : null}

      {/* Center Chat Thread Pane */}
      {!panelExpanded ? (
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Header with Model Switcher & Split Preview Toggle */}
          <header
            className="flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-2.5"
            style={{ borderColor: "var(--qw-border)" }}
          >
            <div className="flex min-w-0 items-center gap-2">
              {!sidebarOpen ? (
                <button
                  type="button"
                  aria-label={isZh ? "展开侧栏" : "Expand sidebar"}
                  onClick={() => setSidebarOpen(true)}
                  className="qw-control hidden h-8 w-8 cursor-pointer items-center justify-center xl:inline-flex"
                  style={{ borderRadius: "var(--qw-radius-sm)", color: "var(--qw-ink-secondary)" }}
                >
                  <QwIcon icon={PanelLeft} size="sm" />
                </button>
              ) : null}
              <div className="flex flex-wrap items-center gap-1.5">
                {switcherModels.map((model) => (
                  <QwModelPill
                    key={model.id}
                    compact
                    model={model}
                    active={model.id === activeModelId}
                    onClick={() => {
                      setActiveModelId(model.id);
                      setBudget(model.defaultBudget);
                    }}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPanelOpen((v) => !v)}
              className="qw-control inline-flex h-8 cursor-pointer items-center gap-1.5 px-2.5 text-[12px] font-medium"
              style={{
                borderRadius: "var(--qw-radius-sm)",
                backgroundColor: panelOpen ? "var(--qw-primary-soft)" : "var(--qw-bg-surface)",
                border: `1px solid ${panelOpen ? "var(--qw-primary-border)" : "var(--qw-border)"}`,
                color: panelOpen ? "var(--qw-primary-text)" : "var(--qw-ink-secondary)",
              }}
            >
              <QwIcon icon={PanelRight} size="xs" />
              <span>{isZh ? "Artifacts 预览" : "Artifacts"}</span>
            </button>
          </header>

          {/* Thread Scroll Area */}
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6">
            <div className="mx-auto max-w-2xl space-y-6">
              {activeThread.turns.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div
                    className="mb-3 flex h-11 w-11 items-center justify-center"
                    style={{
                      borderRadius: "var(--qw-radius-md)",
                      backgroundColor: "var(--qw-primary-soft)",
                      color: "var(--qw-primary-text)",
                    }}
                  >
                    <QwenPrismMark className="h-6 w-6" />
                  </div>
                  <p
                    className="text-[18px] font-semibold"
                    style={{ fontFamily: "var(--qw-font-display)", color: "var(--qw-ink)" }}
                  >
                    {isZh ? "新建千问对话与实时预览" : "Start a Qwen Chat & Live Artifact"}
                  </p>
                  <p className="mt-1 text-[13px]" style={{ color: "var(--qw-ink-muted)" }}>
                    {isZh
                      ? "在下方输入代码或看板需求，生成的 HTML 将自动同步至右侧分栏。"
                      : "Enter any UI or coding prompt below to generate and preview live HTML Artifacts."}
                  </p>
                </div>
              ) : (
                activeThread.turns.map((turn) =>
                  turn.role === "user" ? (
                    <div key={turn.id} className="qw-msg-in flex justify-end">
                      <div
                        className="max-w-[86%] px-4 py-2.5 text-[14px] leading-[1.65]"
                        style={{
                          borderRadius: "var(--qw-radius-lg)",
                          backgroundColor: "var(--qw-bg-bubble)",
                          color: "var(--qw-ink)",
                        }}
                      >
                        <RenderSegments segments={turn.segments[locale]} />
                      </div>
                    </div>
                  ) : (
                    <div key={turn.id} className="qw-msg-in flex items-start gap-3">
                      <div
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center"
                        style={{
                          borderRadius: "var(--qw-radius-sm)",
                          backgroundColor: "var(--qw-primary-soft)",
                          color: "var(--qw-primary-text)",
                          border: "1px solid var(--qw-primary-border)",
                        }}
                      >
                        <QwenPrismMark className="h-4 w-4" />
                      </div>

                      <div className="min-w-0 flex-1 space-y-3">
                        {/* Collapsible Thinking-Budget Readout */}
                        {turn.thoughtSteps && turn.budgetK && turn.budgetK > 0 ? (
                          <QwThinkingBlock
                            locale={locale}
                            budgetK={turn.budgetK}
                            usedTokens={turn.usedTokens ?? 1200}
                            durationSec={turn.thoughtSec ?? 3.5}
                            steps={turn.thoughtSteps[locale]}
                          />
                        ) : null}

                        {/* Clean Bubble-Free Prose */}
                        <p
                          className="text-[14.5px] leading-[1.72]"
                          style={{ color: "var(--qw-ink-body)" }}
                        >
                          <RenderSegments segments={turn.segments[locale]} />
                        </p>

                        {/* Clickable Live Artifact Sync Card */}
                        {turn.artifact ? (
                          <button
                            type="button"
                            onClick={() => handleOpenArtifact(turn.artifact!)}
                            className="qw-control flex w-full cursor-pointer items-center justify-between gap-3 p-3.5 text-left"
                            style={{
                              borderRadius: "var(--qw-radius-md)",
                              backgroundColor:
                                panelOpen && activeArtifact.id === turn.artifact.id
                                  ? "var(--qw-primary-soft)"
                                  : "var(--qw-bg-surface)",
                              border: `1px solid ${
                                panelOpen && activeArtifact.id === turn.artifact.id
                                  ? "var(--qw-primary-border)"
                                  : "var(--qw-border)"
                              }`,
                            }}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className="flex h-9 w-9 shrink-0 items-center justify-center"
                                style={{
                                  borderRadius: "var(--qw-radius-sm)",
                                  backgroundColor: "var(--qw-bg-elevated)",
                                  color: "var(--qw-primary-text)",
                                  border: "1px solid var(--qw-border)",
                                }}
                              >
                                <QwIcon icon={Layers} size="sm" />
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span
                                    className="truncate text-[13.5px] font-semibold"
                                    style={{ color: "var(--qw-ink)" }}
                                  >
                                    {turn.artifact.title[locale]}
                                  </span>
                                  <span
                                    className="font-mono text-[10.5px] font-medium"
                                    style={{ color: "var(--qw-primary-text)" }}
                                  >
                                    {turn.artifact.version}
                                  </span>
                                </div>
                                <div
                                  className="truncate text-[12px]"
                                  style={{ color: "var(--qw-ink-muted)" }}
                                >
                                  {turn.artifact.subtitle[locale]}
                                </div>
                              </div>
                            </div>
                            <QwBadge tone="brand">{turn.artifact.language}</QwBadge>
                          </button>
                        ) : null}

                        {/* Quiet Message Actions */}
                        <div className="flex items-center gap-1" style={{ color: "var(--qw-ink-muted)" }}>
                          <button
                            type="button"
                            aria-label={isZh ? "复制回复" : "Copy reply"}
                            onClick={() =>
                              handleCopy(
                                turn.id,
                                turn.segments[locale].map((s) => s.value).join("")
                              )
                            }
                            className="qw-control inline-flex h-7 w-7 cursor-pointer items-center justify-center hover:opacity-80"
                            style={{ borderRadius: "var(--qw-radius-sm)" }}
                          >
                            <QwIcon icon={copiedId === turn.id ? Check : Copy} size="xs" />
                          </button>
                          <button
                            type="button"
                            aria-label={isZh ? "有帮助" : "Helpful"}
                            onClick={() => setVotes((prev) => ({ ...prev, [turn.id]: "up" }))}
                            className="qw-control inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                            style={{
                              borderRadius: "var(--qw-radius-sm)",
                              color:
                                votes[turn.id] === "up"
                                  ? "var(--qw-primary-text)"
                                  : "var(--qw-ink-muted)",
                            }}
                          >
                            <QwIcon icon={ThumbsUp} size="xs" />
                          </button>
                          <button
                            type="button"
                            aria-label={isZh ? "待改进" : "Not helpful"}
                            onClick={() => setVotes((prev) => ({ ...prev, [turn.id]: "down" }))}
                            className="qw-control inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                            style={{
                              borderRadius: "var(--qw-radius-sm)",
                              color:
                                votes[turn.id] === "down"
                                  ? "var(--qw-danger-ink)"
                                  : "var(--qw-ink-muted)",
                            }}
                          >
                            <QwIcon icon={ThumbsDown} size="xs" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                )
              )}

              {streaming ? (
                <div className="flex items-center gap-2.5 pl-10">
                  <span
                    className="qw-think-pulse h-2 w-2 rounded-full"
                    style={{ backgroundColor: "var(--qw-primary)" }}
                  />
                  <span className="text-[12.5px]" style={{ color: "var(--qw-ink-muted)" }}>
                    {isZh
                      ? `正在编译实时 Artifact（思考预算 ${budget}K）…`
                      : `Synthesizing Live Artifact (${budget}K budget)…`}
                  </span>
                </div>
              ) : null}
            </div>
          </div>

          {/* Sticky Bottom Composer with pb-24 Clearance */}
          <div className="px-4 pt-2 pb-24 sm:px-6">
            <div className="mx-auto max-w-2xl space-y-2">
              <div
                className="qw-composer-ring p-3.5"
                style={{
                  borderRadius: "var(--qw-radius-composer)",
                  backgroundColor: "var(--qw-bg-surface)",
                  border: "1px solid var(--qw-border)",
                  boxShadow: "var(--qw-shadow-composer)",
                }}
              >
                <textarea
                  rows={2}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={
                    isZh
                      ? "继续迭代右侧 Artifact 或输入新问题…"
                      : "Iterate on the live Artifact or ask Qwen…"
                  }
                  className="w-full resize-none bg-transparent px-1 text-[14px] leading-[1.55] focus:outline-none"
                  style={{ color: "var(--qw-ink)" }}
                />
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <QwThinkingBudgetSlider
                    compact
                    locale={locale}
                    value={budget}
                    onChange={setBudget}
                  />
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label={isZh ? "添加附件" : "Attach file"}
                      className="qw-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                      style={{
                        borderRadius: "var(--qw-radius-pill)",
                        color: "var(--qw-ink-secondary)",
                      }}
                    >
                      <QwIcon icon={Paperclip} size="sm" />
                    </button>
                    <QwSendButton
                      streaming={streaming}
                      disabled={!draft.trim()}
                      label={streaming ? (isZh ? "停止" : "Stop") : isZh ? "发送" : "Send"}
                      onClick={handleSend}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Right-Hand Live HTML+Code Split Preview Panel */}
      {panelOpen ? (
        <section
          className={`qw-panel-in flex flex-col border-t pb-24 lg:border-t-0 lg:border-l ${
            panelExpanded ? "w-full" : "w-full lg:w-[44%] xl:w-[42%]"
          }`}
          style={{
            backgroundColor: "var(--qw-bg-sidebar)",
            borderColor: "var(--qw-border)",
          }}
          aria-label={isZh ? "Live Artifacts 预览面板" : "Live Artifacts Split Preview"}
        >
          {/* Panel Header */}
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
            style={{
              backgroundColor: "var(--qw-bg-elevated)",
              borderColor: "var(--qw-border)",
            }}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate text-[13.5px] font-semibold" style={{ color: "var(--qw-ink)" }}>
                  {activeArtifact.title[locale]}
                </span>
                <QwBadge tone="brand">{activeArtifact.version}</QwBadge>
              </div>
              <div className="font-mono text-[11px]" style={{ color: "var(--qw-ink-muted)" }}>
                {activeArtifact.fileName}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Preview / Code Switcher */}
              <div
                className="inline-flex items-center p-0.5 text-[11.5px]"
                style={{
                  borderRadius: "var(--qw-radius-sm)",
                  backgroundColor: "var(--qw-bg-surface)",
                  border: "1px solid var(--qw-border)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setPanelMode("preview")}
                  className="qw-control inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 font-medium"
                  style={{
                    borderRadius: "6px",
                    backgroundColor:
                      panelMode === "preview" ? "var(--qw-bg-elevated)" : "transparent",
                    color: panelMode === "preview" ? "var(--qw-primary-text)" : "var(--qw-ink-muted)",
                    boxShadow: panelMode === "preview" ? "var(--qw-shadow-card)" : "none",
                  }}
                >
                  <QwIcon icon={Eye} size="xs" />
                  <span>{isZh ? "预览" : "Preview"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPanelMode("code")}
                  className="qw-control inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 font-medium"
                  style={{
                    borderRadius: "6px",
                    backgroundColor: panelMode === "code" ? "var(--qw-bg-elevated)" : "transparent",
                    color: panelMode === "code" ? "var(--qw-primary-text)" : "var(--qw-ink-muted)",
                    boxShadow: panelMode === "code" ? "var(--qw-shadow-card)" : "none",
                  }}
                >
                  <QwIcon icon={Code2} size="xs" />
                  <span>{isZh ? "源码" : "Code"}</span>
                </button>
              </div>

              <button
                type="button"
                aria-label={isZh ? "复制源码" : "Copy code"}
                onClick={() => handleCopy("artifact-code", activeArtifact.code)}
                className="qw-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                style={{
                  borderRadius: "var(--qw-radius-sm)",
                  color: "var(--qw-ink-secondary)",
                }}
              >
                <QwIcon icon={copiedId === "artifact-code" ? Check : Copy} size="xs" />
              </button>
              <button
                type="button"
                aria-label={panelExpanded ? (isZh ? "恢复分栏" : "Restore split") : isZh ? "全宽展开" : "Expand"}
                onClick={() => setPanelExpanded((v) => !v)}
                className="qw-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                style={{
                  borderRadius: "var(--qw-radius-sm)",
                  color: "var(--qw-ink-secondary)",
                }}
              >
                <QwIcon icon={panelExpanded ? Minimize2 : Maximize2} size="xs" />
              </button>
              <button
                type="button"
                aria-label={isZh ? "关闭预览" : "Close panel"}
                onClick={() => {
                  setPanelExpanded(false);
                  setPanelOpen(false);
                }}
                className="qw-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                style={{
                  borderRadius: "var(--qw-radius-sm)",
                  color: "var(--qw-ink-secondary)",
                }}
              >
                <QwIcon icon={X} size="xs" />
              </button>
            </div>
          </div>

          {/* Panel Body */}
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            {panelMode === "preview" ? (
              <div
                className="overflow-hidden border"
                style={{
                  borderRadius: "var(--qw-radius-lg)",
                  borderColor: "var(--qw-border)",
                  backgroundColor: "var(--qw-bg-elevated)",
                  boxShadow: "var(--qw-shadow-card)",
                }}
              >
                <LiveArtifactPreview artifact={activeArtifact} locale={locale} />
              </div>
            ) : (
              <div
                className="overflow-hidden border"
                style={{
                  borderRadius: "var(--qw-radius-md)",
                  borderColor: "var(--qw-border)",
                  backgroundColor: "var(--qw-bg-code)",
                }}
              >
                <div
                  className="flex items-center justify-between border-b px-3.5 py-2 font-mono text-[11.5px]"
                  style={{
                    borderColor: "var(--qw-border)",
                    backgroundColor: "var(--qw-bg-code-banner)",
                    color: "var(--qw-ink-secondary)",
                  }}
                >
                  <span>{activeArtifact.fileName}</span>
                  <span>
                    {copiedId === "artifact-code"
                      ? isZh
                        ? "已复制"
                        : "Copied"
                      : `${activeArtifact.code.split("\n").length} lines`}
                  </span>
                </div>
                <pre
                  className="overflow-x-auto p-4 text-[12px] leading-[1.65]"
                  style={{ fontFamily: "var(--qw-font-mono)", color: "var(--qw-ink)" }}
                >
                  <code>{activeArtifact.code}</code>
                </pre>
              </div>
            )}
          </div>
        </section>
      ) : null}
    </div>
  );
}
