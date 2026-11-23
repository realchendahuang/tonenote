import { Activity, ArrowRight, Database, Search, ShieldAlert } from "lucide-react";
import * as React from "react";
import { EuiBadge, EuiButton, EuiIcon, EuiKqlPill, EuiPanel, MetricPulseMark } from "../primitives";

const TIME_WINDOWS = [
  {
    id: "15m",
    label: { zh: "近 15 分钟", en: "Last 15m" },
    rpm: "48,920",
    p99: "184 ms",
    errRate: "0.42%",
    ingest: "1.82 GB/m",
    mintLine: "M0 68 L30 60 L60 62 L90 50 L120 44 L150 48 L180 38 L210 34 L240 40 L270 28 L300 30",
    pinkLine: "M0 94 L30 92 L60 93 L90 88 L120 72 L150 64 L180 86 L210 90 L240 91 L270 92 L300 90",
  },
  {
    id: "1h",
    label: { zh: "近 1 小时", en: "Last 1h" },
    rpm: "42,110",
    p99: "142 ms",
    errRate: "0.19%",
    ingest: "1.54 GB/m",
    mintLine: "M0 60 L30 56 L60 52 L90 55 L120 48 L150 42 L180 45 L210 40 L240 36 L270 38 L300 32",
    pinkLine: "M0 95 L30 94 L60 95 L90 92 L120 89 L150 84 L180 91 L210 93 L240 94 L270 95 L300 94",
  },
  {
    id: "24h",
    label: { zh: "近 24 小时", en: "Last 24h" },
    rpm: "36,480",
    p99: "128 ms",
    errRate: "0.14%",
    ingest: "1.31 GB/m",
    mintLine: "M0 74 L30 70 L60 62 L90 48 L120 38 L150 32 L180 36 L210 44 L240 50 L270 46 L300 40",
    pinkLine: "M0 96 L30 96 L60 94 L90 92 L120 88 L150 85 L180 90 L210 92 L240 94 L270 95 L300 95",
  },
] as const;

export default function EuiLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [windowIdx, setWindowIdx] = React.useState(0);
  const active = TIME_WINDOWS[windowIdx];

  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-canvas)",
        color: "var(--eui-ink)",
        fontFamily: "var(--eui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Compact Top Bar */}
        <header
          style={{
            backgroundColor: "var(--eui-bg-panel)",
            border: "1px solid var(--eui-border)",
            borderRadius: "var(--eui-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <div className="flex items-center gap-2.5">
            <MetricPulseMark className="h-7 w-7" />
            <div>
              <div className="text-sm font-bold tracking-[-0.015em]">
                {isZh ? "脉动可观测平台" : "MetricPulse APM"}
              </div>
              <div
                style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
                className="text-[10px]"
              >
                cluster: prod-observability-01
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <EuiBadge tone="mint" dot pulse>
              {isZh ? "12 节点在线" : "12 Nodes Healthy"}
            </EuiBadge>
            <EuiButton variant="secondary" size="sm">
              {isZh ? "KQL 手册" : "KQL Docs"}
            </EuiButton>
            <EuiButton variant="primary" size="sm">
              <span>{isZh ? "进入日志探索" : "Open Discover"}</span>
              <EuiIcon icon={ArrowRight} size="xs" />
            </EuiButton>
          </div>
        </header>

        {/* Hero Split */}
        <section className="grid items-start gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <EuiBadge tone="blue" dot>
              {isZh ? "统一日志 · 指标 · 分布式链路" : "Unified Logs · Metrics · APM Traces"}
            </EuiBadge>
            <h1 className="text-2xl leading-[1.12] font-bold tracking-[-0.025em] sm:text-4xl">
              {isZh
                ? "秒级定位生产异常的高密度可观测控制台"
                : "Pinpoint production anomalies at millisecond density"}
            </h1>
            <p
              style={{ color: "var(--eui-ink-secondary)" }}
              className="text-xs leading-relaxed sm:text-sm"
            >
              {isZh
                ? "把海量 JSON 日志、时间序列直方图与微服务链路压缩到清爽的 6px 面板网格，用一条 KQL 查询穿透根因。"
                : "Compress high-volume JSON logs, time-series histograms, and distributed traces into crisp 6px panels powered by instant KQL."}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <EuiButton variant="primary" size="lg">
                <EuiIcon icon={Search} size="sm" />
                <span>{isZh ? "启动实时 KQL 检索" : "Launch Live KQL"}</span>
              </EuiButton>
              <EuiButton variant="secondary" size="lg">
                <EuiIcon icon={Activity} size="sm" />
                <span>{isZh ? "查看 SLO 面板" : "View SLO Matrix"}</span>
              </EuiButton>
            </div>
          </div>

          {/* Interactive Live Telemetry Overview Panel */}
          <EuiPanel elevated className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <EuiKqlPill field="service" value="checkout" tone="blue" active />
                <EuiKqlPill field="status" value="500" tone="pink" active />
              </div>
              <div className="flex items-center gap-1">
                {TIME_WINDOWS.map((w, idx) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWindowIdx(idx)}
                    style={{
                      backgroundColor:
                        idx === windowIdx ? "var(--eui-blue)" : "var(--eui-bg-subtle)",
                      color:
                        idx === windowIdx ? "var(--eui-ink-on-blue)" : "var(--eui-ink-secondary)",
                      borderRadius: "var(--eui-radius-xs)",
                    }}
                    className="eui-btn-motion eui-focus-ring cursor-pointer px-2.5 py-1 text-[11px] font-semibold"
                  >
                    {w.label[locale]}
                  </button>
                ))}
              </div>
            </div>

            {/* 4 Tabular KPI Cells */}
            <div className="eui-tabular grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                {
                  label: isZh ? "请求/分" : "Throughput",
                  val: active.rpm,
                  tone: "var(--eui-mint-ink)",
                },
                { label: "P99 Latency", val: active.p99, tone: "var(--eui-blue-ink)" },
                {
                  label: isZh ? "5xx 错误率" : "5xx Rate",
                  val: active.errRate,
                  tone: "var(--eui-pink-ink)",
                },
                {
                  label: isZh ? "日志吞吐" : "Log Ingest",
                  val: active.ingest,
                  tone: "var(--eui-ink)",
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  style={{
                    backgroundColor: "var(--eui-bg-subtle)",
                    border: "1px solid var(--eui-border)",
                    borderRadius: "var(--eui-radius-sm)",
                  }}
                  className="p-2.5"
                >
                  <div
                    style={{ color: "var(--eui-ink-muted)" }}
                    className="text-[10px] font-medium"
                  >
                    {kpi.label}
                  </div>
                  <div
                    style={{ fontFamily: "var(--eui-font-mono)", color: kpi.tone }}
                    className="mt-1 text-sm font-bold"
                  >
                    {kpi.val}
                  </div>
                </div>
              ))}
            </div>

            {/* Multi-series SVG Request / Error Sparkline */}
            <div
              style={{
                backgroundColor: "var(--eui-bg-code)",
                border: "1px solid var(--eui-border)",
                borderRadius: "var(--eui-radius-sm)",
              }}
              className="space-y-2 p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold">
                  {isZh ? "请求量 vs 5xx 尖刺趋势" : "Throughput vs 5xx Spike Trend"}
                </span>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-[2px] bg-[var(--eui-mint)]" />
                    <span>2xx OK</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-[2px] bg-[var(--eui-pink)]" />
                    <span>5xx Error</span>
                  </span>
                </div>
              </div>
              <svg viewBox="0 0 300 105" className="h-28 w-full" aria-hidden="true">
                {[25, 50, 75, 98].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="300"
                    y2={y}
                    stroke="var(--eui-border)"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                ))}
                <path
                  d={active.mintLine}
                  fill="none"
                  stroke="var(--eui-mint)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={active.pinkLine}
                  fill="none"
                  stroke="var(--eui-pink)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </EuiPanel>
        </section>

        {/* Bottom 3 Capability Panels */}
        <section className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Search,
              title: { zh: "结构化 KQL 查询", en: "Structured KQL Filtering" },
              desc: {
                zh: "支持字段自动补全、布林逻辑与过滤胶囊一键开关，免去复杂正则拼接。",
                en: "Toggle boolean field predicates via monospace KQL pills without writing brittle regex pipelines.",
              },
            },
            {
              icon: Database,
              title: { zh: "热温冷分层索引", en: "Hot-Warm-Cold Indexing" },
              desc: {
                zh: "高频热分片毫秒聚合，30 天冷数据自动压缩归档并保持随时可检索。",
                en: "Sub-second aggregations on hot shards with automatic cold tier compression and on-demand search.",
              },
            },
            {
              icon: ShieldAlert,
              title: { zh: "SLO 燃尽率告警", en: "SLO Burn-Rate Alerts" },
              desc: {
                zh: "按错误预算消耗速率精准触发 Webhook，过滤偶发抖动噪音。",
                en: "Trigger webhooks on sustained error-budget burn instead of noisy single-spike alerts.",
              },
            },
          ].map((card) => (
            <EuiPanel key={card.title.en} className="min-w-0 space-y-2 p-4">
              <div className="flex items-center gap-2">
                <span
                  style={{
                    backgroundColor: "var(--eui-blue-soft)",
                    color: "var(--eui-blue-ink)",
                    borderRadius: "var(--eui-radius-xs)",
                  }}
                  className="inline-flex h-7 w-7 items-center justify-center"
                >
                  <EuiIcon icon={card.icon} size="sm" />
                </span>
                <h2 className="text-sm font-bold">{card.title[locale]}</h2>
              </div>
              <p style={{ color: "var(--eui-ink-secondary)" }} className="text-xs leading-relaxed">
                {card.desc[locale]}
              </p>
            </EuiPanel>
          ))}
        </section>
      </div>
    </div>
  );
}
