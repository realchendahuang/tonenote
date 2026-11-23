import { AlertCircle, Check, Copy, Play, Terminal } from "lucide-react";
import * as React from "react";
import {
  GfnBadge,
  GfnButton,
  GfnIcon,
  GfnPanel,
  GfnTimeSeriesSvg,
  type GfnTimeSeriesSeries,
  SignalBoardMark,
} from "../primitives";

interface PromPreset {
  id: string;
  label: { zh: string; en: string };
  expr: string;
  unit: string;
  maxY: number;
  thresholdY: number;
  series: GfnTimeSeriesSeries[];
  samples: { labels: string; value: string; delta: string }[];
}

const PROM_PRESETS: PromPreset[] = [
  {
    id: "http-5xx",
    label: { zh: "5xx 错误率突增", en: "HTTP 5xx Error Rate" },
    expr: 'sum by (service) (rate(http_requests_total{status=~"5.."}[5m])) * 100',
    unit: "%",
    maxY: 10,
    thresholdY: 3.5,
    series: [
      {
        id: "checkout",
        label: 'service="checkout-api"',
        colorVar: "--gfn-crimson",
        values: [0.4, 0.5, 0.9, 2.8, 5.4, 4.9, 3.6, 2.4],
        unit: "%",
      },
      {
        id: "payments",
        label: 'service="payment-gw"',
        colorVar: "--gfn-flame",
        values: [0.2, 0.3, 0.4, 1.1, 1.9, 1.6, 1.2, 0.8],
        unit: "%",
      },
      {
        id: "edge",
        label: 'service="edge-proxy"',
        colorVar: "--gfn-sky",
        values: [0.1, 0.1, 0.2, 0.5, 0.7, 0.6, 0.4, 0.3],
        unit: "%",
      },
    ],
    samples: [
      {
        labels: '{service="checkout-api", cluster="prod-eu-1", status="502"}',
        value: "2.41%",
        delta: "+1.98%",
      },
      {
        labels: '{service="payment-gw", cluster="prod-eu-1", status="504"}',
        value: "0.82%",
        delta: "+0.54%",
      },
      {
        labels: '{service="edge-proxy", cluster="prod-us-east", status="503"}',
        value: "0.31%",
        delta: "+0.18%",
      },
    ],
  },
  {
    id: "p99-lat",
    label: { zh: "p99 分位延迟", en: "p99 Request Latency" },
    expr: "histogram_quantile(0.99, sum by (le, route) (rate(http_duration_ms_bucket[5m])))",
    unit: "ms",
    maxY: 400,
    thresholdY: 250,
    series: [
      {
        id: "post-order",
        label: 'route="/v2/orders"',
        colorVar: "--gfn-flame",
        values: [128, 134, 152, 238, 318, 286, 214, 189],
        unit: "ms",
      },
      {
        id: "get-feed",
        label: 'route="/v2/catalog"',
        colorVar: "--gfn-sky",
        values: [64, 68, 74, 88, 102, 95, 81, 76],
        unit: "ms",
      },
      {
        id: "health",
        label: 'route="/healthz"',
        colorVar: "--gfn-emerald",
        values: [12, 11, 13, 14, 16, 15, 13, 12],
        unit: "ms",
      },
    ],
    samples: [
      {
        labels: '{route="/v2/orders", method="POST", region="eu-central"}',
        value: "189 ms",
        delta: "+61 ms",
      },
      {
        labels: '{route="/v2/catalog", method="GET", region="us-east"}',
        value: "76 ms",
        delta: "+12 ms",
      },
      {
        labels: '{route="/healthz", method="GET", region="global"}',
        value: "12 ms",
        delta: "0 ms",
      },
    ],
  },
  {
    id: "mem-avail",
    label: { zh: "节点可用内存比", en: "Node Memory Headroom" },
    expr: "(1 - (node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)) * 100",
    unit: "%",
    maxY: 100,
    thresholdY: 85,
    series: [
      {
        id: "node-01",
        label: 'instance="eu-node-01"',
        colorVar: "--gfn-flame",
        values: [68, 70, 73, 78, 84, 82, 79, 80],
        unit: "%",
      },
      {
        id: "node-02",
        label: 'instance="eu-node-02"',
        colorVar: "--gfn-sky",
        values: [56, 58, 59, 62, 65, 64, 62, 63],
        unit: "%",
      },
      {
        id: "node-03",
        label: 'instance="us-node-04"',
        colorVar: "--gfn-emerald",
        values: [42, 43, 44, 46, 47, 45, 44, 45],
        unit: "%",
      },
    ],
    samples: [
      {
        labels: '{instance="eu-node-01:9100", role="compute-xl"}',
        value: "80.2%",
        delta: "+12.1%",
      },
      { labels: '{instance="eu-node-02:9100", role="compute-xl"}', value: "63.4%", delta: "+7.4%" },
      { labels: '{instance="us-node-04:9100", role="compute-md"}', value: "45.0%", delta: "+3.0%" },
    ],
  },
];

const EXPLORE_TS = ["14:00", "14:05", "14:10", "14:15", "14:20", "14:25", "14:30", "14:35"];

export default function GrafanaContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [presetId, setPresetId] = React.useState(PROM_PRESETS[0].id);
  const [queryText, setQueryText] = React.useState(PROM_PRESETS[0].expr);
  const [queryMode, setQueryMode] = React.useState<"range" | "instant">("range");
  const [running, setRunning] = React.useState(false);
  const [syntaxErr, setSyntaxErr] = React.useState<string | null>(null);
  const [execMs, setExecMs] = React.useState(42);
  const [copied, setCopied] = React.useState(false);

  const activePreset = PROM_PRESETS.find((p) => p.id === presetId) ?? PROM_PRESETS[0];

  const selectPreset = (preset: PromPreset) => {
    setPresetId(preset.id);
    setQueryText(preset.expr);
    setSyntaxErr(null);
    setExecMs(34 + preset.id.length * 2);
  };

  const handleRunQuery = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = queryText.trim();
    if (!trimmed) {
      setSyntaxErr(isZh ? "请输入有效的 PromQL 表达式。" : "Enter a valid PromQL expression.");
      return;
    }
    const openParens = (trimmed.match(/\(/g) ?? []).length;
    const closeParens = (trimmed.match(/\)/g) ?? []).length;
    if (openParens !== closeParens) {
      setSyntaxErr(
        isZh
          ? "PromQL 语法错误：圆括号未成对闭合。"
          : "PromQL syntax error: unbalanced parentheses."
      );
      return;
    }
    setSyntaxErr(null);
    setRunning(true);
    window.setTimeout(() => {
      setRunning(false);
      setExecMs(28 + (trimmed.length % 35));
    }, 380);
  };

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--gfn-bg-canvas)",
        color: "var(--gfn-ink)",
        fontFamily: "var(--gfn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Explore Header */}
        <header className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-2.5">
            <SignalBoardMark className="h-6 w-6" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-bold tracking-[-0.01em]">
                  {isZh ? "PromQL 实时查询探索器" : "PromQL Interactive Explorer"}
                </h1>
                <GfnBadge tone="flame">prometheus-prod-eu</GfnBadge>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(["range", "instant"] as const).map((mode) => {
              const active = queryMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setQueryMode(mode)}
                  style={{
                    backgroundColor: active ? "var(--gfn-sky-soft)" : "var(--gfn-bg-panel)",
                    borderColor: active ? "var(--gfn-sky)" : "var(--gfn-border)",
                    color: active ? "var(--gfn-sky-ink)" : "var(--gfn-ink-secondary)",
                    borderRadius: "var(--gfn-radius-sm)",
                    fontFamily: "var(--gfn-font-mono)",
                  }}
                  className="gfn-btn-motion gfn-focus-ring cursor-pointer border px-2.5 py-1 text-[11px] font-semibold uppercase"
                >
                  {mode === "range"
                    ? isZh
                      ? "Range 时序"
                      : "Range"
                    : isZh
                      ? "Instant 快照"
                      : "Instant"}
                </button>
              );
            })}
          </div>
        </header>

        {/* PromQL Editor Card */}
        <GfnPanel
          title={isZh ? "查询编辑器 A" : "Query Editor A"}
          badge={<GfnBadge tone="emerald">{execMs} ms</GfnBadge>}
          actions={
            <GfnButton variant="ghost" size="sm" onClick={handleCopy}>
              <GfnIcon icon={copied ? Check : Copy} size="xs" />
              <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制语句" : "Copy"}</span>
            </GfnButton>
          }
          bodyClassName="space-y-3 p-4"
        >
          {/* Preset PromQL Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span style={{ color: "var(--gfn-ink-muted)" }} className="text-[11px] font-semibold">
              {isZh ? "常用模板：" : "Presets:"}
            </span>
            {PROM_PRESETS.map((preset) => {
              const active = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => selectPreset(preset)}
                  style={{
                    backgroundColor: active ? "var(--gfn-flame-soft)" : "var(--gfn-bg-subtle)",
                    borderColor: active ? "var(--gfn-flame)" : "var(--gfn-border)",
                    color: active ? "var(--gfn-flame-ink)" : "var(--gfn-ink-secondary)",
                    borderRadius: "var(--gfn-radius-sm)",
                  }}
                  className="gfn-btn-motion gfn-focus-ring cursor-pointer border px-2 py-1 text-[11px] font-semibold"
                >
                  {isZh ? preset.label.zh : preset.label.en}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleRunQuery} className="space-y-2">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative min-w-0 flex-1">
                <span
                  style={{ color: "var(--gfn-flame-ink)" }}
                  className="pointer-events-none absolute top-2.5 left-2.5"
                >
                  <GfnIcon icon={Terminal} size="sm" />
                </span>
                <input
                  id="gfn-promql-input"
                  type="text"
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  aria-label="PromQL Expression"
                  aria-invalid={syntaxErr ? true : undefined}
                  style={{
                    backgroundColor: "var(--gfn-bg-code)",
                    borderColor: syntaxErr ? "var(--gfn-crimson)" : "var(--gfn-border-strong)",
                    borderRadius: "var(--gfn-radius-sm)",
                    color: "var(--gfn-ink)",
                    fontFamily: "var(--gfn-font-mono)",
                  }}
                  className={`gfn-input-shell w-full border py-2 pr-3 pl-8 text-xs font-medium outline-none ${
                    syntaxErr ? "gfn-input-error" : ""
                  }`}
                />
              </div>
              <GfnButton type="submit" variant="primary" size="md" loading={running}>
                <GfnIcon icon={Play} size="xs" />
                <span>{isZh ? "运行查询" : "Run query"}</span>
              </GfnButton>
            </div>
            {syntaxErr ? (
              <p
                role="alert"
                style={{ color: "var(--gfn-crimson-ink)" }}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold"
              >
                <GfnIcon icon={AlertCircle} size="xs" />
                <span>{syntaxErr}</span>
              </p>
            ) : null}
          </form>
        </GfnPanel>

        {/* Graph Panel (shown in Range mode) */}
        {queryMode === "range" ? (
          <GfnPanel
            title={isZh ? activePreset.label.zh : activePreset.label.en}
            subtitle={isZh ? "点击下方图例可隔离单条序列" : "Click legend chips to isolate series"}
            badge={<GfnBadge tone="sky">Step 15s</GfnBadge>}
          >
            <GfnTimeSeriesSvg
              series={activePreset.series}
              timestamps={EXPLORE_TS}
              maxY={activePreset.maxY}
              unit={activePreset.unit}
              thresholdY={activePreset.thresholdY}
              thresholdLabel={`Threshold ${activePreset.thresholdY}${activePreset.unit}`}
              height={176}
            />
          </GfnPanel>
        ) : null}

        {/* Instant Metric Labels & Samples Table */}
        <GfnPanel
          title={isZh ? "Prometheus 实时标签样本表" : "Prometheus Label Vector Samples"}
          badge={<GfnBadge tone="neutral">{activePreset.samples.length} series</GfnBadge>}
          bodyClassName="p-0"
        >
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--gfn-bg-subtle)",
                    borderColor: "var(--gfn-border)",
                    color: "var(--gfn-ink-secondary)",
                  }}
                  className="border-b text-[11px] font-semibold"
                >
                  <th className="px-3.5 py-2">
                    {isZh ? "指标标签集 (Metric Labels)" : "Metric Labels"}
                  </th>
                  <th className="px-3.5 py-2 text-right">{isZh ? "最新样本值" : "Latest Value"}</th>
                  <th className="px-3.5 py-2 text-right">{isZh ? "15m 变化" : "15m Delta"}</th>
                </tr>
              </thead>
              <tbody>
                {activePreset.samples.map((row) => (
                  <tr
                    key={row.labels}
                    style={{ borderColor: "var(--gfn-border)" }}
                    className="border-b last:border-b-0 hover:bg-[var(--gfn-bg-panel-hover)]"
                  >
                    <td className="px-3.5 py-2.5">
                      <code
                        style={{ fontFamily: "var(--gfn-font-mono)", color: "var(--gfn-sky-ink)" }}
                        className="text-[11px]"
                      >
                        {row.labels}
                      </code>
                    </td>
                    <td
                      style={{ fontFamily: "var(--gfn-font-mono)", color: "var(--gfn-ink)" }}
                      className="gfn-tabular px-3.5 py-2.5 text-right font-bold"
                    >
                      {row.value}
                    </td>
                    <td
                      style={{ fontFamily: "var(--gfn-font-mono)", color: "var(--gfn-flame-ink)" }}
                      className="gfn-tabular px-3.5 py-2.5 text-right font-semibold"
                    >
                      {row.delta}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GfnPanel>
      </div>
    </div>
  );
}
