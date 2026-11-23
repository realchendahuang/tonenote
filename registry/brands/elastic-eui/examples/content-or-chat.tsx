import { ChevronDown, ChevronRight, Clock, RefreshCw, Search, Terminal, X } from "lucide-react";
import * as React from "react";
import { EuiBadge, EuiButton, EuiIcon, EuiKqlPill, EuiPanel, MetricPulseMark } from "../primitives";

interface LogEntry {
  id: string;
  bucketIdx: number;
  timestamp: string;
  status: number;
  service: string;
  traceId: string;
  latencyMs: number;
  message: string;
  payload: Record<string, unknown>;
}

const HISTOGRAM_BUCKETS = [
  { label: "14:00", ok: 42, warn: 6, err: 2 },
  { label: "14:05", ok: 48, warn: 8, err: 4 },
  { label: "14:10", ok: 39, warn: 12, err: 18 },
  { label: "14:15", ok: 31, warn: 15, err: 34 },
  { label: "14:20", ok: 36, warn: 14, err: 26 },
  { label: "14:25", ok: 45, warn: 9, err: 8 },
  { label: "14:30", ok: 52, warn: 7, err: 3 },
  { label: "14:35", ok: 49, warn: 5, err: 2 },
];

const LOG_ENTRIES: LogEntry[] = [
  {
    id: "log-101",
    bucketIdx: 3,
    timestamp: "14:16:42.819",
    status: 500,
    service: "checkout",
    traceId: "tr_8f92e4a10bc7",
    latencyMs: 912,
    message: "upstream payment_lock timeout after 900ms on shard eu-west-3",
    payload: {
      "@timestamp": "2026-11-23T14:16:42.819Z",
      "service.name": "checkout",
      "http.response.status_code": 500,
      "trace.id": "tr_8f92e4a10bc7",
      "span.duration_ms": 912,
      "error.type": "LockAcquisitionTimeout",
      "host.region": "eu-west-3",
    },
  },
  {
    id: "log-102",
    bucketIdx: 3,
    timestamp: "14:17:05.104",
    status: 500,
    service: "checkout",
    traceId: "tr_8f92e4a10d44",
    latencyMs: 884,
    message: "circuit breaker open for ledger.commit_reservation",
    payload: {
      "@timestamp": "2026-11-23T14:17:05.104Z",
      "service.name": "checkout",
      "http.response.status_code": 500,
      "trace.id": "tr_8f92e4a10d44",
      "span.duration_ms": 884,
      "error.type": "CircuitBreakerOpen",
      "retry.attempt": 3,
    },
  },
  {
    id: "log-103",
    bucketIdx: 4,
    timestamp: "14:21:19.442",
    status: 429,
    service: "checkout",
    traceId: "tr_8f92e4a11920",
    latencyMs: 310,
    message: "rate limiter throttled burst token bucket tenant=acme_eu",
    payload: {
      "@timestamp": "2026-11-23T14:21:19.442Z",
      "service.name": "checkout",
      "http.response.status_code": 429,
      "trace.id": "tr_8f92e4a11920",
      "span.duration_ms": 310,
      "client.tenant": "acme_eu",
    },
  },
  {
    id: "log-104",
    bucketIdx: 5,
    timestamp: "14:26:03.218",
    status: 200,
    service: "inventory",
    traceId: "tr_8f92e4a13c01",
    latencyMs: 54,
    message: "reservation batch flushed cleanly (128 sku rows)",
    payload: {
      "@timestamp": "2026-11-23T14:26:03.218Z",
      "service.name": "inventory",
      "http.response.status_code": 200,
      "trace.id": "tr_8f92e4a13c01",
      "span.duration_ms": 54,
      "batch.size": 128,
    },
  },
  {
    id: "log-105",
    bucketIdx: 2,
    timestamp: "14:12:51.903",
    status: 500,
    service: "checkout",
    traceId: "tr_8f92e4a09a77",
    latencyMs: 965,
    message: "deadlock detected while updating order_id=ORD-99241",
    payload: {
      "@timestamp": "2026-11-23T14:12:51.903Z",
      "service.name": "checkout",
      "http.response.status_code": 500,
      "trace.id": "tr_8f92e4a09a77",
      "span.duration_ms": 965,
      "db.statement": "UPDATE orders SET state='LOCKED' WHERE id=$1",
    },
  },
];

export default function EuiLogExplorerExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [kqlText, setKqlText] = React.useState("status:500 AND service:checkout");
  const [filter500, setFilter500] = React.useState(true);
  const [filterCheckout, setFilterCheckout] = React.useState(true);
  const [selectedBucket, setSelectedBucket] = React.useState<number | null>(null);
  const [expandedId, setExpandedId] = React.useState<string | null>(LOG_ENTRIES[0].id);
  const [refreshing, setRefreshing] = React.useState(false);

  const visibleLogs = LOG_ENTRIES.filter((entry) => {
    if (filter500 && entry.status !== 500) return false;
    if (filterCheckout && entry.service !== "checkout") return false;
    if (selectedBucket !== null && entry.bucketIdx !== selectedBucket) return false;
    const rawQ = kqlText
      .replace(/status:\d+/gi, "")
      .replace(/service:\S+/gi, "")
      .replace(/\b(AND|OR)\b/gi, "")
      .trim()
      .toLowerCase();
    if (rawQ && !`${entry.message} ${entry.traceId}`.toLowerCase().includes(rawQ)) return false;
    return true;
  });

  const activeLog = visibleLogs.find((l) => l.id === expandedId) ?? visibleLogs[0] ?? null;

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => setRefreshing(false), 320);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-canvas)",
        color: "var(--eui-ink)",
        fontFamily: "var(--eui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top KQL Search Bar & Syntax Filter Pills */}
        <EuiPanel className="space-y-3 p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MetricPulseMark className="h-6 w-6" />
              <h1 className="text-sm font-bold">
                {isZh ? "Discover · 实时 KQL 日志探索器" : "Discover · Live KQL Log Explorer"}
              </h1>
              <EuiBadge tone="blue">{visibleLogs.length} hits</EuiBadge>
            </div>
            <div className="flex items-center gap-2 text-[11px]">
              <span
                style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
                className="inline-flex items-center gap-1"
              >
                <EuiIcon icon={Clock} size="xs" />
                <span>14:00 – 14:40 UTC</span>
              </span>
              <EuiButton variant="primary" size="sm" loading={refreshing} onClick={handleRefresh}>
                <EuiIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "刷新" : "Refresh"}</span>
              </EuiButton>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--eui-bg-code)",
              border: "1px solid var(--eui-border-strong)",
              borderRadius: "var(--eui-radius-sm)",
            }}
            className="eui-input-shell flex items-center gap-2 px-3 py-2"
          >
            <EuiIcon icon={Search} size="sm" className="text-[var(--eui-blue)]" />
            <input
              type="text"
              value={kqlText}
              onChange={(e) => setKqlText(e.target.value)}
              aria-label="KQL Query"
              style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink)" }}
              className="w-full min-w-0 bg-transparent text-xs outline-none"
              placeholder="status:500 AND service:checkout"
            />
            <span
              style={{
                backgroundColor: "var(--eui-blue-soft)",
                color: "var(--eui-blue-ink)",
                borderRadius: "var(--eui-radius-xs)",
                fontFamily: "var(--eui-font-mono)",
              }}
              className="shrink-0 px-1.5 py-0.5 text-[10px] font-bold"
            >
              KQL
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span style={{ color: "var(--eui-ink-muted)" }} className="text-[11px] font-medium">
              {isZh ? "激活过滤胶囊：" : "Active Filters:"}
            </span>
            <EuiKqlPill
              field="status"
              value="500"
              tone="pink"
              active={filter500}
              onToggle={() => setFilter500((v) => !v)}
            />
            <EuiKqlPill
              field="service"
              value="checkout"
              tone="blue"
              active={filterCheckout}
              onToggle={() => setFilterCheckout((v) => !v)}
            />
            {selectedBucket !== null ? (
              <EuiKqlPill
                field="bucket"
                value={HISTOGRAM_BUCKETS[selectedBucket].label}
                tone="amber"
                active
                onToggle={() => setSelectedBucket(null)}
                onRemove={() => setSelectedBucket(null)}
              />
            ) : null}
          </div>
        </EuiPanel>

        {/* Interactive SVG Time-Series Log Histogram */}
        <EuiPanel className="space-y-2.5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold">
              {isZh
                ? "时间序列日志直方图（点击柱子钻取时间桶）"
                : "Time-Series Log Histogram (Click bar to drill down)"}
            </span>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-[2px] bg-[var(--eui-mint)]" />
                <span>2xx</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-[2px] bg-[var(--eui-amber)]" />
                <span>4xx</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-[2px] bg-[var(--eui-pink)]" />
                <span>5xx</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {HISTOGRAM_BUCKETS.map((bucket, idx) => {
              const selected = selectedBucket === idx;
              const maxTotal = 85;
              const okPct = Math.round((bucket.ok / maxTotal) * 100);
              const warnPct = Math.round((bucket.warn / maxTotal) * 100);
              const errPct = Math.round((bucket.err / maxTotal) * 100);

              return (
                <button
                  key={bucket.label}
                  type="button"
                  onClick={() => setSelectedBucket(selected ? null : idx)}
                  style={{
                    backgroundColor: selected ? "var(--eui-blue-soft)" : "var(--eui-bg-subtle)",
                    border: `1px solid ${selected ? "var(--eui-blue)" : "var(--eui-border)"}`,
                    borderRadius: "var(--eui-radius-xs)",
                  }}
                  className="eui-btn-motion eui-focus-ring flex cursor-pointer flex-col items-center gap-1.5 p-2"
                >
                  <div className="flex h-20 w-full flex-col justify-end gap-[1px]">
                    <div
                      style={{
                        height: `${errPct}%`,
                        backgroundColor: "var(--eui-pink)",
                        transition: "height var(--eui-dur-chart) var(--eui-ease-snap)",
                      }}
                      className="w-full rounded-t-[2px]"
                    />
                    <div
                      style={{
                        height: `${warnPct}%`,
                        backgroundColor: "var(--eui-amber)",
                      }}
                      className="w-full"
                    />
                    <div
                      style={{
                        height: `${okPct}%`,
                        backgroundColor: "var(--eui-mint)",
                      }}
                      className="w-full rounded-b-[2px]"
                    />
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--eui-font-mono)",
                      color: "var(--eui-ink-secondary)",
                    }}
                    className="eui-tabular text-[10px] font-semibold"
                  >
                    {bucket.label}
                  </span>
                </button>
              );
            })}
          </div>
        </EuiPanel>

        {/* Log Stream Table + Expandable JSON Trace Drawer */}
        <div className="grid items-start gap-4 lg:grid-cols-12">
          <EuiPanel className="min-w-0 overflow-hidden lg:col-span-7">
            <div
              style={{
                backgroundColor: "var(--eui-bg-subtle)",
                borderBottom: "1px solid var(--eui-border)",
              }}
              className="flex items-center justify-between px-3.5 py-2 text-[11px] font-semibold"
            >
              <span>{isZh ? "命中日志流" : "Matched Log Events"}</span>
              <span style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}>
                @timestamp desc
              </span>
            </div>

            {visibleLogs.length === 0 ? (
              <div className="space-y-2 p-8 text-center text-xs">
                <p style={{ color: "var(--eui-ink-secondary)" }}>
                  {isZh
                    ? "当前 KQL 过滤条件下无匹配日志。"
                    : "No log documents match your current KQL filters."}
                </p>
                <EuiButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setFilter500(false);
                    setFilterCheckout(false);
                    setSelectedBucket(null);
                    setKqlText("");
                  }}
                >
                  <span>{isZh ? "显示全部日志" : "Show All Events"}</span>
                </EuiButton>
              </div>
            ) : (
              <div className="divide-y divide-[var(--eui-border)]">
                {visibleLogs.map((entry) => {
                  const isOpen = activeLog?.id === entry.id;
                  const statusTone =
                    entry.status >= 500 ? "pink" : entry.status >= 400 ? "amber" : "mint";
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setExpandedId(entry.id)}
                      style={{
                        backgroundColor: isOpen ? "var(--eui-blue-soft)" : "transparent",
                      }}
                      className="eui-focus-ring flex w-full cursor-pointer items-start gap-2.5 px-3.5 py-2.5 text-left transition-colors hover:bg-[var(--eui-bg-hover)]"
                    >
                      <EuiIcon
                        icon={isOpen ? ChevronDown : ChevronRight}
                        size="xs"
                        className="mt-1 text-[var(--eui-ink-muted)]"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="eui-tabular flex flex-wrap items-center gap-2 text-[11px]">
                          <span
                            style={{
                              fontFamily: "var(--eui-font-mono)",
                              color: "var(--eui-ink-muted)",
                            }}
                          >
                            {entry.timestamp}
                          </span>
                          <EuiBadge tone={statusTone}>{entry.status}</EuiBadge>
                          <EuiBadge tone="blue">{entry.service}</EuiBadge>
                          <span
                            style={{
                              fontFamily: "var(--eui-font-mono)",
                              color: "var(--eui-ink-secondary)",
                            }}
                            className="ml-auto font-semibold"
                          >
                            {entry.latencyMs}ms
                          </span>
                        </div>
                        <div
                          style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink)" }}
                          className="truncate text-[11px]"
                        >
                          {entry.message}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </EuiPanel>

          {/* Expandable JSON Trace Log Drawer */}
          <EuiPanel elevated className="eui-drawer-in min-w-0 space-y-3 p-4 lg:col-span-5">
            <div
              style={{ borderBottom: "1px solid var(--eui-border)" }}
              className="flex items-center justify-between gap-2 pb-2.5"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <EuiIcon icon={Terminal} size="sm" className="text-[var(--eui-blue)]" />
                <span>{isZh ? "JSON 链路追踪抽屉" : "JSON Trace Drawer"}</span>
              </div>
              {activeLog ? (
                <button
                  type="button"
                  onClick={() => setExpandedId(null)}
                  aria-label={isZh ? "折叠抽屉" : "Collapse drawer"}
                  style={{ color: "var(--eui-ink-muted)" }}
                  className="eui-focus-ring cursor-pointer rounded p-1"
                >
                  <EuiIcon icon={X} size="xs" />
                </button>
              ) : null}
            </div>

            {activeLog ? (
              <div className="space-y-3">
                <div className="eui-tabular flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span
                    style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-blue-ink)" }}
                    className="font-semibold"
                  >
                    {activeLog.traceId}
                  </span>
                  <EuiBadge tone={activeLog.status >= 500 ? "pink" : "mint"}>
                    HTTP {activeLog.status} · {activeLog.latencyMs}ms
                  </EuiBadge>
                </div>
                <pre
                  style={{
                    backgroundColor: "var(--eui-bg-code)",
                    border: "1px solid var(--eui-border)",
                    borderRadius: "var(--eui-radius-sm)",
                    fontFamily: "var(--eui-font-mono)",
                    color: "var(--eui-ink)",
                  }}
                  className="overflow-x-auto p-3 text-[11px] leading-relaxed"
                >
                  {JSON.stringify(activeLog.payload, null, 2)}
                </pre>
              </div>
            ) : (
              <p style={{ color: "var(--eui-ink-muted)" }} className="py-6 text-center text-xs">
                {isZh
                  ? "点击左侧任意日志行以展开完整 JSON 链路载荷。"
                  : "Select any log event on the left to inspect its structured JSON trace."}
              </p>
            )}
          </EuiPanel>
        </div>
      </div>
    </div>
  );
}
