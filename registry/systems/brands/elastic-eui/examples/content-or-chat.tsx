import {
  ChevronDown,
  ChevronRight,
  Clock,
  Filter,
  Plus,
  RefreshCw,
  Search,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  EuiBadge,
  EuiButton,
  EuiCodeBlock,
  EuiHeaderBar,
  EuiIcon,
  EuiKqlPill,
  EuiPanel,
  EuiTabs,
} from "../primitives";

interface LogDoc {
  id: string;
  bucketIdx: number;
  timestamp: string;
  status: number;
  level: "error" | "warn" | "info";
  service: string;
  region: string;
  traceId: string;
  latencyMs: number;
  message: string;
  fields: Record<string, string | number>;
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

const LOG_DOCS: LogDoc[] = [
  {
    id: "doc-101",
    bucketIdx: 3,
    timestamp: "14:16:42.819",
    status: 500,
    level: "error",
    service: "checkout-api",
    region: "eu-central-1",
    traceId: "tr_8f92e4a10bc7",
    latencyMs: 912,
    message: "upstream payment_lock timeout after 900ms on shard eu-west-3",
    fields: {
      "@timestamp": "2026-11-24T14:16:42.819Z",
      "service.name": "checkout-api",
      "log.level": "error",
      "http.response.status_code": 500,
      "trace.id": "tr_8f92e4a10bc7",
      "event.duration_ms": 912,
      "error.type": "LockAcquisitionTimeout",
      "cloud.region": "eu-central-1",
    },
  },
  {
    id: "doc-102",
    bucketIdx: 3,
    timestamp: "14:17:05.104",
    status: 500,
    level: "error",
    service: "checkout-api",
    region: "eu-central-1",
    traceId: "tr_8f92e4a10d44",
    latencyMs: 884,
    message: "circuit breaker open for ledger.commit_reservation (attempt 3/3)",
    fields: {
      "@timestamp": "2026-11-24T14:17:05.104Z",
      "service.name": "checkout-api",
      "log.level": "error",
      "http.response.status_code": 500,
      "trace.id": "tr_8f92e4a10d44",
      "event.duration_ms": 884,
      "error.type": "CircuitBreakerOpen",
      "cloud.region": "eu-central-1",
    },
  },
  {
    id: "doc-103",
    bucketIdx: 4,
    timestamp: "14:21:19.442",
    status: 429,
    level: "warn",
    service: "checkout-api",
    region: "us-east-1",
    traceId: "tr_8f92e4a11920",
    latencyMs: 310,
    message: "rate limiter throttled burst token bucket tenant=acme_eu",
    fields: {
      "@timestamp": "2026-11-24T14:21:19.442Z",
      "service.name": "checkout-api",
      "log.level": "warn",
      "http.response.status_code": 429,
      "trace.id": "tr_8f92e4a11920",
      "event.duration_ms": 310,
      "client.tenant": "acme_eu",
      "cloud.region": "us-east-1",
    },
  },
  {
    id: "doc-104",
    bucketIdx: 5,
    timestamp: "14:26:03.218",
    status: 200,
    level: "info",
    service: "inventory-sync",
    region: "us-east-1",
    traceId: "tr_8f92e4a13c01",
    latencyMs: 54,
    message: "reservation batch flushed cleanly (128 sku rows)",
    fields: {
      "@timestamp": "2026-11-24T14:26:03.218Z",
      "service.name": "inventory-sync",
      "log.level": "info",
      "http.response.status_code": 200,
      "trace.id": "tr_8f92e4a13c01",
      "event.duration_ms": 54,
      "batch.size": 128,
      "cloud.region": "us-east-1",
    },
  },
  {
    id: "doc-105",
    bucketIdx: 2,
    timestamp: "14:12:51.903",
    status: 500,
    level: "error",
    service: "payment-ledger",
    region: "eu-central-1",
    traceId: "tr_8f92e4a09a77",
    latencyMs: 965,
    message: "deadlock detected while updating order_id=ORD-99241",
    fields: {
      "@timestamp": "2026-11-24T14:12:51.903Z",
      "service.name": "payment-ledger",
      "log.level": "error",
      "http.response.status_code": 500,
      "trace.id": "tr_8f92e4a09a77",
      "event.duration_ms": 965,
      "db.statement": "UPDATE orders SET state='LOCKED' WHERE id=$1",
      "cloud.region": "eu-central-1",
    },
  },
];

const FIELD_STATS = [
  {
    field: "service.name",
    topValues: [
      { value: "checkout-api", pct: 60 },
      { value: "payment-ledger", pct: 20 },
      { value: "inventory-sync", pct: 20 },
    ],
  },
  {
    field: "http.response.status_code",
    topValues: [
      { value: "500", pct: 60 },
      { value: "429", pct: 20 },
      { value: "200", pct: 20 },
    ],
  },
  {
    field: "log.level",
    topValues: [
      { value: "error", pct: 60 },
      { value: "warn", pct: 20 },
      { value: "info", pct: 20 },
    ],
  },
];

export default function EuiLogExplorerExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [kqlText, setKqlText] = React.useState(
    'service.name: "checkout-api" AND http.response.status_code: 500'
  );
  const [filterService, setFilterService] = React.useState<string | null>("checkout-api");
  const [filterStatus, setFilterStatus] = React.useState<string | null>("500");
  const [filterLevel, setFilterLevel] = React.useState<string | null>("error");
  const [selectedBucket, setSelectedBucket] = React.useState<number | null>(null);
  const [expandedId, setExpandedId] = React.useState<string>(LOG_DOCS[0].id);
  const [docView, setDocView] = React.useState<"table" | "json">("table");
  const [refreshing, setRefreshing] = React.useState(false);

  const visibleLogs = LOG_DOCS.filter((doc) => {
    if (filterService && doc.service !== filterService) return false;
    if (filterStatus && String(doc.status) !== filterStatus) return false;
    if (filterLevel && doc.level !== filterLevel) return false;
    if (selectedBucket !== null && doc.bucketIdx !== selectedBucket) return false;
    const cleaned = kqlText
      .replace(/service\.name:\s*"?[\w-]+"?/gi, "")
      .replace(/http\.response\.status_code:\s*\d+/gi, "")
      .replace(/log\.level:\s*"?[\w-]+"?/gi, "")
      .replace(/\b(AND|OR)\b/gi, "")
      .trim()
      .toLowerCase();
    if (cleaned && !`${doc.message} ${doc.traceId}`.toLowerCase().includes(cleaned)) return false;
    return true;
  });

  const activeDoc = visibleLogs.find((d) => d.id === expandedId) ?? visibleLogs[0] ?? null;

  const applyFieldFilter = (field: string, value: string) => {
    if (field === "service.name") setFilterService(value);
    if (field === "http.response.status_code") setFilterStatus(value);
    if (field === "log.level") setFilterLevel(value);
  };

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
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Kibana Discover Breadcrumb Chrome */}
      <EuiHeaderBar
        breadcrumbs={["Analytics", "Discover", "logs-*"]}
        right={
          <>
            <span
              style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
              className="eui-tabular inline-flex items-center gap-1 text-[11px]"
            >
              <EuiIcon icon={Clock} size="xs" />
              <span>14:00 – 14:40 UTC</span>
            </span>
            <EuiButton variant="primary" size="sm" loading={refreshing} onClick={handleRefresh}>
              {!refreshing && <EuiIcon icon={RefreshCw} size="xs" />}
              <span>{isZh ? "更新查询" : "Refresh"}</span>
            </EuiButton>
          </>
        }
      />

      <div className="mx-auto w-full max-w-6xl space-y-4 px-4 py-5 sm:px-6 lg:px-8">
        {/* Title & Interactive KQL Query Builder Bar */}
        <EuiPanel className="space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1
                style={{ fontFamily: "var(--eui-font-display)" }}
                className="text-base font-bold tracking-[-0.02em] sm:text-lg"
              >
                {isZh
                  ? "Kibana Discover · 交互式 KQL 日志探索器"
                  : "Kibana Discover · KQL Log Explorer"}
              </h1>
              <EuiBadge tone="primary" solid>
                {visibleLogs.length} hits
              </EuiBadge>
            </div>
            <span
              style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
              className="text-[11px]"
            >
              Data view: logs-checkout-* · 18ms
            </span>
          </div>

          <div
            style={{
              backgroundColor: "var(--eui-bg-code)",
              border: "1px solid var(--eui-border-strong)",
              borderRadius: "var(--eui-radius-sm)",
            }}
            className="eui-input-shell flex items-center gap-2 px-3 py-2"
          >
            <EuiIcon icon={Search} size="sm" className="text-[var(--eui-primary)]" />
            <input
              type="text"
              value={kqlText}
              onChange={(e) => setKqlText(e.target.value)}
              aria-label="KQL Query Bar"
              style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink)" }}
              className="w-full min-w-0 bg-transparent text-xs outline-none"
              placeholder='service.name: "checkout-api" AND http.response.status_code: 500'
            />
            <span
              style={{
                backgroundColor: "var(--eui-primary-soft)",
                color: "var(--eui-primary-ink)",
                borderRadius: "var(--eui-radius-xs)",
                fontFamily: "var(--eui-font-mono)",
              }}
              className="shrink-0 px-1.5 py-0.5 text-[10px] font-bold"
            >
              KQL
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ color: "var(--eui-ink-muted)" }}
              className="inline-flex items-center gap-1 text-[11px] font-semibold"
            >
              <EuiIcon icon={Filter} size="xs" />
              <span>{isZh ? "过滤胶囊：" : "Filters:"}</span>
            </span>
            {filterService && (
              <EuiKqlPill
                field="service.name"
                value={filterService}
                tone="primary"
                onRemove={() => setFilterService(null)}
              />
            )}
            {filterStatus && (
              <EuiKqlPill
                field="http.response.status_code"
                value={filterStatus}
                tone="accent"
                onRemove={() => setFilterStatus(null)}
              />
            )}
            {filterLevel && (
              <EuiKqlPill
                field="log.level"
                value={filterLevel}
                tone="warning"
                onRemove={() => setFilterLevel(null)}
              />
            )}
            {selectedBucket !== null && (
              <EuiKqlPill
                field="@timestamp"
                value={HISTOGRAM_BUCKETS[selectedBucket].label}
                tone="teal"
                onRemove={() => setSelectedBucket(null)}
              />
            )}
            {(filterService || filterStatus || filterLevel || selectedBucket !== null) && (
              <button
                type="button"
                onClick={() => {
                  setFilterService(null);
                  setFilterStatus(null);
                  setFilterLevel(null);
                  setSelectedBucket(null);
                  setKqlText("");
                }}
                style={{ color: "var(--eui-primary-ink)" }}
                className="eui-focus-ring cursor-pointer rounded px-1.5 py-0.5 text-[11px] font-semibold hover:underline"
              >
                {isZh ? "显示全部事件" : "Show all events"}
              </button>
            )}
          </div>
        </EuiPanel>

        {/* Live SVG Time-Bucket Histogram */}
        <EuiPanel className="space-y-2.5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold">
              {isZh
                ? "文档计数时间桶直方图（点击柱条按 5 分钟钻取）"
                : "Document Count Time-Bucket Histogram (Click bar to filter 5m bucket)"}
            </span>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1">
                <span
                  style={{ backgroundColor: "var(--eui-teal)" }}
                  className="h-2 w-2 rounded-[2px]"
                />
                <span>2xx Info</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span
                  style={{ backgroundColor: "var(--eui-warning)" }}
                  className="h-2 w-2 rounded-[2px]"
                />
                <span>4xx Warn</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span
                  style={{ backgroundColor: "var(--eui-accent)" }}
                  className="h-2 w-2 rounded-[2px]"
                />
                <span>5xx Error</span>
              </span>
            </div>
          </div>

          <svg
            viewBox="0 0 640 96"
            className="h-24 w-full"
            role="img"
            aria-label="Discover log histogram"
          >
            {[20, 46, 72].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="640"
                y2={y}
                stroke="var(--eui-border)"
                strokeDasharray="3 3"
                strokeWidth="1"
              />
            ))}
            {HISTOGRAM_BUCKETS.map((b, idx) => {
              const x = idx * 78 + 18;
              const okH = Math.round(b.ok * 0.8);
              const warnH = Math.round(b.warn * 0.8);
              const errH = Math.round(b.err * 0.8);
              const yOk = 76 - okH;
              const yWarn = yOk - warnH;
              const yErr = yWarn - errH;
              const sel = selectedBucket === idx;
              return (
                <g
                  key={b.label}
                  onClick={() => setSelectedBucket(sel ? null : idx)}
                  className="cursor-pointer"
                >
                  {sel && (
                    <rect
                      x={x - 5}
                      y="4"
                      width="56"
                      height="74"
                      rx="4"
                      fill="var(--eui-primary-soft)"
                      stroke="var(--eui-primary)"
                      strokeWidth="1.2"
                    />
                  )}
                  <rect x={x} y={yOk} width="46" height={okH} rx="2" fill="var(--eui-teal)" />
                  <rect x={x} y={yWarn} width="46" height={warnH} fill="var(--eui-warning)" />
                  <rect x={x} y={yErr} width="46" height={errH} rx="2" fill="var(--eui-accent)" />
                  <text
                    x={x + 23}
                    y="92"
                    textAnchor="middle"
                    fill="var(--eui-ink-muted)"
                    fontSize="10"
                    fontFamily="var(--eui-font-mono)"
                  >
                    {b.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </EuiPanel>

        {/* 3-Zone Discover Layout: Field Stats Sidebar + Log Table + Table/JSON Viewer */}
        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Left: Field Statistics Sidebar */}
          <EuiPanel className="min-w-0 space-y-3.5 p-3.5 lg:col-span-3">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>{isZh ? "可用字段统计" : "Available Fields"}</span>
              <EuiBadge tone="neutral">ECS</EuiBadge>
            </div>
            <div className="space-y-3">
              {FIELD_STATS.map((fs) => (
                <div key={fs.field} className="space-y-1.5">
                  <div
                    style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink)" }}
                    className="truncate text-[11px] font-semibold"
                  >
                    {fs.field}
                  </div>
                  <div className="space-y-1">
                    {fs.topValues.map((tv) => (
                      <div key={tv.value} className="space-y-0.5">
                        <div className="flex items-center justify-between gap-1 text-[10.5px]">
                          <span
                            style={{
                              fontFamily: "var(--eui-font-mono)",
                              color: "var(--eui-ink-secondary)",
                            }}
                            className="truncate"
                          >
                            {tv.value}
                          </span>
                          <div className="flex shrink-0 items-center gap-1">
                            <span
                              style={{
                                fontFamily: "var(--eui-font-mono)",
                                color: "var(--eui-ink-muted)",
                              }}
                              className="eui-tabular"
                            >
                              {tv.pct}%
                            </span>
                            <button
                              type="button"
                              onClick={() => applyFieldFilter(fs.field, tv.value)}
                              aria-label={`Filter ${fs.field}:${tv.value}`}
                              style={{ color: "var(--eui-primary-ink)" }}
                              className="eui-focus-ring cursor-pointer rounded p-0.5 hover:bg-[var(--eui-primary-soft)]"
                            >
                              <EuiIcon icon={Plus} size="xs" />
                            </button>
                          </div>
                        </div>
                        <div
                          style={{ backgroundColor: "var(--eui-bg-subtle)" }}
                          className="h-1 w-full overflow-hidden rounded-full"
                        >
                          <div
                            style={{
                              width: `${tv.pct}%`,
                              backgroundColor: "var(--eui-primary)",
                            }}
                            className="h-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </EuiPanel>

          {/* Middle: Matched Log Stream */}
          <EuiPanel className="min-w-0 overflow-hidden lg:col-span-5">
            <div
              style={{
                backgroundColor: "var(--eui-bg-subtle)",
                borderBottom: "1px solid var(--eui-border)",
              }}
              className="flex items-center justify-between px-3.5 py-2 text-[11px] font-semibold"
            >
              <span>{isZh ? "命中日志文档" : "Matched Documents"}</span>
              <span style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}>
                @timestamp desc
              </span>
            </div>

            {visibleLogs.length === 0 ? (
              <div className="space-y-2.5 p-6 text-center text-xs">
                <p style={{ color: "var(--eui-ink-secondary)" }}>
                  {isZh
                    ? "当前 KQL 过滤组合无命中日志文档。"
                    : "No log documents match the active KQL filter combination."}
                </p>
                <EuiButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setFilterService(null);
                    setFilterStatus(null);
                    setFilterLevel(null);
                    setSelectedBucket(null);
                    setKqlText("");
                  }}
                >
                  {isZh ? "清空过滤查看全部" : "View All Documents"}
                </EuiButton>
              </div>
            ) : (
              <div className="divide-y divide-[var(--eui-border)]">
                {visibleLogs.map((doc) => {
                  const isOpen = activeDoc?.id === doc.id;
                  const statusTone =
                    doc.status >= 500 ? "accent" : doc.status >= 400 ? "warning" : "success";
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setExpandedId(doc.id)}
                      style={{
                        backgroundColor: isOpen ? "var(--eui-primary-soft)" : "transparent",
                      }}
                      className="eui-focus-ring flex w-full cursor-pointer items-start gap-2 px-3 py-2.5 text-left transition-colors hover:bg-[var(--eui-bg-hover)]"
                    >
                      <EuiIcon
                        icon={isOpen ? ChevronDown : ChevronRight}
                        size="xs"
                        className="mt-1 text-[var(--eui-ink-muted)]"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="eui-tabular flex flex-wrap items-center gap-1.5 text-[10.5px]">
                          <span
                            style={{
                              fontFamily: "var(--eui-font-mono)",
                              color: "var(--eui-ink-muted)",
                            }}
                          >
                            {doc.timestamp}
                          </span>
                          <EuiBadge tone={statusTone}>{doc.status}</EuiBadge>
                          <EuiBadge tone="primary">{doc.service}</EuiBadge>
                          <span
                            style={{
                              fontFamily: "var(--eui-font-mono)",
                              color: "var(--eui-ink-secondary)",
                            }}
                            className="ml-auto font-semibold"
                          >
                            {doc.latencyMs}ms
                          </span>
                        </div>
                        <div
                          style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink)" }}
                          className="truncate text-[11px]"
                        >
                          {doc.message}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </EuiPanel>

          {/* Right: Expandable Document Viewer (Table / JSON Tabs) */}
          <EuiPanel elevated className="eui-drawer-in min-w-0 space-y-3 p-4 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <EuiIcon icon={Terminal} size="sm" className="text-[var(--eui-primary)]" />
                <span>{isZh ? "文档详情检视" : "Expanded Document"}</span>
              </div>
              {activeDoc && (
                <EuiBadge tone={activeDoc.status >= 500 ? "accent" : "teal"}>
                  {activeDoc.traceId}
                </EuiBadge>
              )}
            </div>

            <EuiTabs
              activeId={docView}
              onSelect={setDocView}
              tabs={[
                { id: "table", label: isZh ? "字段表 Table" : "Table" },
                { id: "json", label: "JSON" },
              ]}
            />

            {activeDoc ? (
              docView === "table" ? (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[11px]">
                    <tbody>
                      {Object.entries(activeDoc.fields).map(([k, v]) => (
                        <tr
                          key={k}
                          style={{ borderBottom: "1px solid var(--eui-border)" }}
                          className="last:border-b-0"
                        >
                          <td
                            style={{
                              fontFamily: "var(--eui-font-mono)",
                              color: "var(--eui-ink-muted)",
                            }}
                            className="py-1.5 pr-2 align-top font-semibold whitespace-nowrap"
                          >
                            {k}
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--eui-font-mono)",
                              color: "var(--eui-ink)",
                            }}
                            className="py-1.5 break-all"
                          >
                            {String(v)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EuiCodeBlock
                  code={JSON.stringify(activeDoc.fields, null, 2)}
                  language="JSON"
                  copyLabel={isZh ? "复制 JSON" : "Copy JSON"}
                  copiedLabel={isZh ? "已复制" : "Copied"}
                />
              )
            ) : (
              <p style={{ color: "var(--eui-ink-muted)" }} className="py-6 text-center text-xs">
                {isZh
                  ? "选择日志行以查看字段表与 JSON 载荷。"
                  : "Select a log row to inspect Table/JSON details."}
              </p>
            )}
          </EuiPanel>
        </div>
      </div>
    </div>
  );
}
