import { Activity, BellRing, Clock, Play, RefreshCw, ShieldCheck, Terminal } from "lucide-react";
import * as React from "react";
import {
  GfnBadge,
  GfnButton,
  GfnIcon,
  GfnPanel,
  GfnSwitch,
  GfnThresholdGauge,
  GfnTimeSeriesSvg,
  type GfnTimeSeriesSeries,
  SignalBoardMark,
} from "../primitives";

type TimeWindow = "15m" | "1h" | "6h" | "24h";

const WINDOW_DATA: Record<
  TimeWindow,
  {
    timestamps: string[];
    series: GfnTimeSeriesSeries[];
    gauges: { cpu: number; heap: number; budget: number };
    rps: string;
    p99: string;
    firing: number;
  }
> = {
  "15m": {
    timestamps: ["14:20", "14:22", "14:24", "14:26", "14:28", "14:30", "14:32", "14:35"],
    series: [
      {
        id: "ingress",
        label: "edge-gateway",
        colorVar: "--gfn-sky",
        values: [62, 68, 71, 84, 79, 73, 69, 74],
        unit: "k/s",
      },
      {
        id: "checkout",
        label: "checkout-api",
        colorVar: "--gfn-flame",
        values: [28, 31, 35, 58, 49, 36, 33, 34],
        unit: "k/s",
      },
      {
        id: "cache",
        label: "redis-mesh",
        colorVar: "--gfn-emerald",
        values: [44, 46, 48, 51, 50, 47, 45, 46],
        unit: "k/s",
      },
    ],
    gauges: { cpu: 78, heap: 61, budget: 88 },
    rps: "154.2k/s",
    p99: "64.8 ms",
    firing: 2,
  },
  "1h": {
    timestamps: ["13:35", "13:45", "13:55", "14:05", "14:15", "14:20", "14:28", "14:35"],
    series: [
      {
        id: "ingress",
        label: "edge-gateway",
        colorVar: "--gfn-sky",
        values: [54, 58, 63, 66, 75, 82, 72, 74],
        unit: "k/s",
      },
      {
        id: "checkout",
        label: "checkout-api",
        colorVar: "--gfn-flame",
        values: [24, 25, 29, 31, 46, 56, 35, 34],
        unit: "k/s",
      },
      {
        id: "cache",
        label: "redis-mesh",
        colorVar: "--gfn-emerald",
        values: [40, 41, 43, 45, 49, 52, 46, 46],
        unit: "k/s",
      },
    ],
    gauges: { cpu: 72, heap: 59, budget: 79 },
    rps: "148.6k/s",
    p99: "58.2 ms",
    firing: 1,
  },
  "6h": {
    timestamps: ["08:30", "09:30", "10:30", "11:30", "12:30", "13:15", "13:55", "14:35"],
    series: [
      {
        id: "ingress",
        label: "edge-gateway",
        colorVar: "--gfn-sky",
        values: [38, 46, 59, 64, 61, 69, 77, 74],
        unit: "k/s",
      },
      {
        id: "checkout",
        label: "checkout-api",
        colorVar: "--gfn-flame",
        values: [15, 22, 29, 34, 30, 38, 44, 34],
        unit: "k/s",
      },
      {
        id: "cache",
        label: "redis-mesh",
        colorVar: "--gfn-emerald",
        values: [29, 34, 41, 44, 43, 46, 49, 46],
        unit: "k/s",
      },
    ],
    gauges: { cpu: 56, heap: 54, budget: 64 },
    rps: "131.4k/s",
    p99: "46.1 ms",
    firing: 0,
  },
  "24h": {
    timestamps: ["15:00", "18:00", "21:00", "00:00", "03:00", "07:00", "11:00", "14:35"],
    series: [
      {
        id: "ingress",
        label: "edge-gateway",
        colorVar: "--gfn-sky",
        values: [68, 72, 54, 32, 26, 44, 65, 74],
        unit: "k/s",
      },
      {
        id: "checkout",
        label: "checkout-api",
        colorVar: "--gfn-flame",
        values: [32, 36, 25, 14, 11, 21, 33, 34],
        unit: "k/s",
      },
      {
        id: "cache",
        label: "redis-mesh",
        colorVar: "--gfn-emerald",
        values: [47, 49, 39, 25, 22, 35, 45, 46],
        unit: "k/s",
      },
    ],
    gauges: { cpu: 49, heap: 52, budget: 48 },
    rps: "112.9k/s",
    p99: "41.5 ms",
    firing: 0,
  },
};

export default function GrafanaLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [windowKey, setWindowKey] = React.useState<TimeWindow>("15m");
  const [autoRefresh, setAutoRefresh] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);

  const snapshot = WINDOW_DATA[windowKey];

  const handleManualRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => setRefreshing(false), 450);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--gfn-bg-canvas)",
        color: "var(--gfn-ink)",
        fontFamily: "var(--gfn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Full-Bleed Grafana Saga Top Navigation & Time-Range Bar */}
      <nav
        style={{
          backgroundColor: "var(--gfn-bg-panel)",
          borderColor: "var(--gfn-border)",
        }}
        className="border-b px-4 py-2.5 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-2.5">
            <SignalBoardMark className="h-6 w-6" />
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <span className="truncate text-sm font-bold tracking-[-0.01em]">
                {isZh ? "信标监控台 SignalBoard" : "SignalBoard Ops"}
              </span>
              <span style={{ color: "var(--gfn-ink-muted)" }} className="hidden text-xs sm:inline">
                / {isZh ? "核心大盘" : "Dashboards"} / {isZh ? "全球边缘 SRE" : "Global Edge SRE"}
              </span>
              <GfnBadge tone="flame">v11.4</GfnBadge>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Time range selector */}
            <div
              style={{
                backgroundColor: "var(--gfn-bg-code)",
                borderColor: "var(--gfn-border)",
                borderRadius: "var(--gfn-radius-sm)",
              }}
              className="inline-flex items-center border p-0.5"
              role="group"
              aria-label={isZh ? "时间范围选择" : "Time range"}
            >
              <span
                style={{ color: "var(--gfn-ink-muted)" }}
                className="inline-flex items-center px-1.5"
              >
                <GfnIcon icon={Clock} size="xs" />
              </span>
              {(["15m", "1h", "6h", "24h"] as TimeWindow[]).map((w) => {
                const active = w === windowKey;
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWindowKey(w)}
                    style={{
                      backgroundColor: active ? "var(--gfn-sky-soft)" : "transparent",
                      color: active ? "var(--gfn-sky-ink)" : "var(--gfn-ink-secondary)",
                      borderRadius: "var(--gfn-radius-xs)",
                      fontFamily: "var(--gfn-font-mono)",
                    }}
                    className="gfn-btn-motion gfn-focus-ring cursor-pointer px-2 py-1 text-[11px] font-semibold"
                  >
                    {w}
                  </button>
                );
              })}
            </div>

            <GfnButton
              variant="secondary"
              size="sm"
              loading={refreshing}
              onClick={handleManualRefresh}
            >
              <GfnIcon icon={RefreshCw} size="xs" />
              <span>{isZh ? "抓取" : "Scrape"}</span>
            </GfnButton>

            <div className="flex items-center gap-1.5">
              <GfnSwitch
                checked={autoRefresh}
                onChange={setAutoRefresh}
                ariaLabel={isZh ? "开启 5 秒自动刷新" : "Enable 5s auto-refresh"}
              />
              <span
                style={{ fontFamily: "var(--gfn-font-mono)", color: "var(--gfn-ink-muted)" }}
                className="text-[11px]"
              >
                5s
              </span>
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6 lg:px-8">
        {/* Hero Value Banner + Live Stat Strip */}
        <div className="grid gap-4 lg:grid-cols-12">
          <GfnPanel
            className="lg:col-span-5"
            bodyClassName="flex h-full flex-col justify-between gap-4 p-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <GfnBadge tone="emerald" dot pulse={autoRefresh}>
                  {isZh ? "全链路遥测在线" : "ALL SCRAPE TARGETS UP"}
                </GfnBadge>
                <GfnBadge tone="sky">Prometheus · OTLP</GfnBadge>
              </div>
              <h1 className="text-2xl leading-[1.15] font-bold tracking-[-0.03em] sm:text-[28px]">
                {isZh ? (
                  <>
                    让每一毫秒抖动在
                    <span style={{ color: "var(--gfn-flame-ink)" }}>深石墨面板</span>
                    无所遁形。
                  </>
                ) : (
                  <>
                    Pinpoint every latency spike on{" "}
                    <span style={{ color: "var(--gfn-flame-ink)" }}>graphite-grade</span> telemetry.
                  </>
                )}
              </h1>
              <p
                style={{ color: "var(--gfn-ink-secondary)" }}
                className="text-xs leading-relaxed sm:text-[13px]"
              >
                {isZh
                  ? "统一 Prometheus 时序指标、SLO 燃烧率仪表与即时 PromQL 探索器。零装饰噪点，专为 24/7 值班大屏与高密度故障排障而生。"
                  : "Unify Prometheus time-series metrics, SLO burn-rate threshold gauges, and live PromQL exploration inside sharp 4px panels built for 24/7 incident triage."}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <GfnButton variant="flame" size="md">
                  <GfnIcon icon={Play} size="xs" />
                  <span>{isZh ? "启动实时监控台" : "Launch live NOC"}</span>
                </GfnButton>
                <GfnButton variant="secondary" size="md">
                  <GfnIcon icon={Terminal} size="xs" />
                  <span>{isZh ? "打开 PromQL 探索" : "Open PromQL Explore"}</span>
                </GfnButton>
              </div>

              {/* Compact Tabular KPI Strip */}
              <div
                style={{ borderColor: "var(--gfn-border)" }}
                className="grid grid-cols-3 gap-2 border-t pt-3"
              >
                <div>
                  <div style={{ color: "var(--gfn-ink-muted)" }} className="text-[10px] uppercase">
                    {isZh ? "吞吐量" : "Throughput"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--gfn-font-mono)", color: "var(--gfn-sky-ink)" }}
                    className="gfn-tabular text-sm font-bold"
                  >
                    {snapshot.rps}
                  </div>
                </div>
                <div>
                  <div style={{ color: "var(--gfn-ink-muted)" }} className="text-[10px] uppercase">
                    {isZh ? "边缘 p99" : "Edge p99"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--gfn-font-mono)", color: "var(--gfn-flame-ink)" }}
                    className="gfn-tabular text-sm font-bold"
                  >
                    {snapshot.p99}
                  </div>
                </div>
                <div>
                  <div style={{ color: "var(--gfn-ink-muted)" }} className="text-[10px] uppercase">
                    {isZh ? "活跃告警" : "Firing"}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--gfn-font-mono)",
                      color:
                        snapshot.firing > 0 ? "var(--gfn-crimson-ink)" : "var(--gfn-emerald-ink)",
                    }}
                    className="gfn-tabular text-sm font-bold"
                  >
                    {snapshot.firing}
                  </div>
                </div>
              </div>
            </div>
          </GfnPanel>

          {/* Hero Live Multi-Series Time-Series Panel */}
          <GfnPanel
            title={isZh ? "全球边缘请求速率 (req/s)" : "Global Edge Request Rate (req/s)"}
            subtitle={`window=${windowKey} · sum by (service) (rate(http_requests_total[5m]))`}
            badge={
              <GfnBadge
                tone={snapshot.firing > 0 ? "crimson" : "emerald"}
                dot
                pulse={snapshot.firing > 0}
              >
                {snapshot.firing > 0
                  ? isZh
                    ? `${snapshot.firing} 条告警触发`
                    : `${snapshot.firing} Firing`
                  : isZh
                    ? "SLO 达标"
                    : "SLO Nominal"}
              </GfnBadge>
            }
            className="lg:col-span-7"
          >
            <GfnTimeSeriesSvg
              series={snapshot.series}
              timestamps={snapshot.timestamps}
              maxY={100}
              unit="k"
              thresholdY={78}
              thresholdLabel={isZh ? "扩容阈值 78k/s" : "Autoscale 78k/s"}
              height={188}
            />
          </GfnPanel>
        </div>

        {/* Semi-Circle Threshold Gauges Row */}
        <div className="grid gap-4 sm:grid-cols-3">
          <GfnPanel
            title={isZh ? "计算节点 CPU 饱和度" : "Compute CPU Saturation"}
            badge={<GfnBadge tone="flame">prod-eu-1</GfnBadge>}
            bodyClassName="p-4"
          >
            <GfnThresholdGauge
              value={snapshot.gauges.cpu}
              warnAt={65}
              critAt={85}
              unit="%"
              label={isZh ? "64 核集群均值" : "64-Core Fleet Mean"}
              sublabel="node_cpu_seconds_total"
            />
          </GfnPanel>

          <GfnPanel
            title={isZh ? "JVM / Go 堆内存水位" : "Runtime Heap Allocation"}
            badge={<GfnBadge tone="emerald">Healthy</GfnBadge>}
            bodyClassName="p-4"
          >
            <GfnThresholdGauge
              value={snapshot.gauges.heap}
              warnAt={70}
              critAt={88}
              unit="%"
              label={isZh ? "常驻堆利用率" : "Live Heap Footprint"}
              sublabel="go_memstats_alloc_bytes"
            />
          </GfnPanel>

          <GfnPanel
            title={isZh ? "30 日错误预算燃烧率" : "30d Error Budget Burn"}
            badge={
              <GfnBadge tone={snapshot.gauges.budget >= 85 ? "crimson" : "amber"} dot>
                {snapshot.gauges.budget >= 85 ? "High Burn" : "Watch"}
              </GfnBadge>
            }
            bodyClassName="p-4"
          >
            <GfnThresholdGauge
              value={snapshot.gauges.budget}
              warnAt={65}
              critAt={85}
              unit="%"
              label={isZh ? "99.95% SLO 预算消耗" : "99.95% SLO Consumption"}
              sublabel="slo:http_5xx_ratio:rate5m"
            />
          </GfnPanel>
        </div>

        {/* Bottom Capability Strip */}
        <div
          style={{
            backgroundColor: "var(--gfn-bg-panel)",
            borderColor: "var(--gfn-border)",
            borderRadius: "var(--gfn-radius-md)",
          }}
          className="grid gap-3 border p-3.5 sm:grid-cols-3"
        >
          {[
            {
              icon: Activity,
              title: isZh ? "亚秒级 Prometheus 抓取" : "Sub-Second Prometheus Scrape",
              desc: isZh
                ? "高基数标签索引与 15s 粒度热缓存"
                : "High-cardinality label index with 15s hot cache",
            },
            {
              icon: BellRing,
              title: isZh ? "多级告警路由与静默" : "Unified Alert Routing & Silences",
              desc: isZh
                ? "按严重度分级派发至值班 Webhook"
                : "Severity-grouped routing to on-call webhooks",
            },
            {
              icon: ShieldCheck,
              title: isZh ? "多租户联邦与角色管控" : "Multi-Tenant RBAC & Federation",
              desc: isZh
                ? "按团队隔离数据源、大盘目录与值班静默规则"
                : "Isolate data sources, dashboard folders, and silence rules per team",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-2.5">
              <span
                style={{
                  backgroundColor: "var(--gfn-flame-soft)",
                  color: "var(--gfn-flame-ink)",
                  borderRadius: "var(--gfn-radius-sm)",
                }}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
              >
                <GfnIcon icon={item.icon} size="sm" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-semibold">{item.title}</div>
                <div style={{ color: "var(--gfn-ink-muted)" }} className="text-[11px]">
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
