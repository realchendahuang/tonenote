import { FileCode2, Pause, Play, Plus, RotateCcw, Search, Terminal } from "lucide-react";
import * as React from "react";
import {
  DdgAlert,
  DdgBadge,
  DdgButton,
  DdgIcon,
  DdgQueryInput,
  DdgSectionHeader,
  HoundTraceMark,
} from "../primitives";

type LogSeverity = "ERROR" | "WARN" | "INFO";

interface LogFrame {
  id: string;
  ts: string;
  severity: LogSeverity;
  service: string;
  host: string;
  traceId: string;
  messageZh: string;
  messageEn: string;
  payload: Record<string, string | number>;
}

const LOG_EVENTS: ReadonlyArray<LogFrame> = [
  {
    id: "lg-101",
    ts: "14:22:08.419",
    severity: "ERROR",
    service: "pg-orders-primary",
    host: "pg-primary-01",
    traceId: "tr_8a41e09c",
    messageZh: "账本行级排他锁等待超时 61.8ms，已触发自动重试队列",
    messageEn: "Row-level exclusive lock wait exceeded 61.8ms on ledger_accounts; retry queued",
    payload: {
      service: "pg-orders-primary",
      trace_id: "tr_8a41e09c",
      lock_wait_ms: 61.8,
      sql_state: "55P03",
      merchant_shard: "iad-07",
    },
  },
  {
    id: "lg-102",
    ts: "14:22:08.302",
    severity: "WARN",
    service: "edge-api-gateway",
    host: "kube-edge-04",
    traceId: "tr_8a41e09c",
    messageZh: "上游结账接口 p99 突破 200ms 软阈值，启动自适应限流保护",
    messageEn:
      "Upstream checkout p99 crossed 200ms soft budget; adaptive concurrency limiter engaged",
    payload: {
      service: "edge-api-gateway",
      trace_id: "tr_8a41e09c",
      p99_ms: 214.6,
      concurrency_limit: 480,
      region: "us-east-1",
    },
  },
  {
    id: "lg-103",
    ts: "14:22:07.994",
    severity: "INFO",
    service: "kafka-settlement-bus",
    host: "kafka-broker-03",
    traceId: "tr_7c20b11d",
    messageZh: "分区 7 完成 1,240 条清结算事件批量落盘，消费滞后 0ms",
    messageEn: "Partition 7 committed 1,240 settlement records; consumer lag steady at 0ms",
    payload: {
      service: "kafka-settlement-bus",
      trace_id: "tr_7c20b11d",
      batch_size: 1240,
      consumer_lag_ms: 0,
      acks: "all",
    },
  },
  {
    id: "lg-104",
    ts: "14:22:07.612",
    severity: "ERROR",
    service: "payment-webhook-relay",
    host: "relay-pod-11",
    traceId: "tr_6b18f33a",
    messageZh: "回调端点返回 HTTP 503，进入指数退避第 2 次重试窗口",
    messageEn:
      "Merchant webhook endpoint returned HTTP 503; scheduled exponential backoff attempt 2",
    payload: {
      service: "payment-webhook-relay",
      trace_id: "tr_6b18f33a",
      http_status: 503,
      retry_attempt: 2,
      backoff_sec: 15,
    },
  },
  {
    id: "lg-105",
    ts: "14:22:07.118",
    severity: "INFO",
    service: "redis-session-cluster",
    host: "redis-shard-02",
    traceId: "tr_8a41e09c",
    messageZh: "会话缓存命中率维持 99.4%，连接池空闲率 68%",
    messageEn: "Session cache hit ratio steady at 99.4% with 68% connection pool headroom",
    payload: {
      service: "redis-session-cluster",
      trace_id: "tr_8a41e09c",
      hit_ratio: 0.994,
      pool_idle_pct: 68,
    },
  },
];

export default function DatadogOpsContentStudio({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("env:prod-us-east");
  const [activeSev, setActiveSev] = React.useState<"ALL" | LogSeverity>("ALL");
  const [streaming, setStreaming] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState("lg-101");
  const [noteInput, setNoteInput] = React.useState("");
  const [notes, setNotes] = React.useState<Array<{ id: string; author: string; text: string }>>([
    {
      id: "n1",
      author: "SRE-ONCALL",
      text: isZh
        ? "已确认 pg-primary-01 锁等待与商户批量对账任务重合，建议错峰至 04:00 UTC。"
        : "Confirmed pg-primary-01 lock contention overlaps batch reconciliation; reschedule to 04:00 UTC.",
    },
  ]);

  const visibleLogs = LOG_EVENTS.filter((item) => {
    const sevOk = activeSev === "ALL" || item.severity === activeSev;
    const cleaned = query.trim().toLowerCase();
    if (!cleaned || cleaned === "env:prod-us-east") return sevOk;
    const token = cleaned.replace(/^(service|status|host):/, "");
    return (
      sevOk &&
      (item.service.toLowerCase().includes(token) ||
        item.severity.toLowerCase().includes(token) ||
        item.host.toLowerCase().includes(token) ||
        item.traceId.toLowerCase().includes(token) ||
        item.messageEn.toLowerCase().includes(token) ||
        item.messageZh.includes(token))
    );
  });

  const selectedLog =
    visibleLogs.find((l) => l.id === selectedId) ?? visibleLogs[0] ?? LOG_EVENTS[0];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    setNotes((prev) => [{ id: `n-${Date.now()}`, author: "YOU · ONCALL", text: trimmed }, ...prev]);
    setNoteInput("");
  };

  const resetQuery = () => {
    setQuery("env:prod-us-east");
    setActiveSev("ALL");
  };

  const sevTone = (sev: LogSeverity) =>
    sev === "ERROR" ? "danger" : sev === "WARN" ? "warn" : "ok";

  return (
    <div
      style={{
        backgroundColor: "var(--ddg-bg)",
        color: "var(--ddg-ink)",
        fontFamily: "var(--ddg-font-sans)",
      }}
      className="w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top Query Studio Bar */}
        <header
          style={{
            backgroundColor: "var(--ddg-surface-card)",
            borderColor: "var(--ddg-border)",
            borderRadius: "var(--ddg-radius-sm)",
            boxShadow: "var(--ddg-shadow-card)",
          }}
          className="space-y-3 border p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <HoundTraceMark envLabel="LOG STUDIO" />
            <div className="flex flex-wrap items-center gap-2">
              <DdgBadge tone={streaming ? "ok" : "warn"} dot mono>
                {streaming
                  ? isZh
                    ? "实时尾流 412 条/秒"
                    : "STREAMING 412/S"
                  : isZh
                    ? "尾流已暂停"
                    : "STREAM PAUSED"}
              </DdgBadge>
              <DdgButton
                size="sm"
                variant={streaming ? "ink" : "primary"}
                leftIcon={<DdgIcon icon={streaming ? Pause : Play} size="xs" />}
                onClick={() => setStreaming((s) => !s)}
              >
                {streaming ? (isZh ? "暂停尾流" : "Pause Tail") : isZh ? "恢复尾流" : "Resume Tail"}
              </DdgButton>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-8">
              <DdgQueryInput
                id="ddg-log-query"
                label={isZh ? "结构化日志与指标查询语句" : "Structured Log & Facet Query"}
                value={query}
                onChange={setQuery}
                placeholder="service:pg-orders-primary status:error"
                leftIcon={<DdgIcon icon={Search} size="sm" />}
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5 md:col-span-4 md:justify-end">
              {(["ALL", "ERROR", "WARN", "INFO"] as const).map((sev) => (
                <DdgButton
                  key={sev}
                  size="sm"
                  variant={activeSev === sev ? "primary" : "default"}
                  onClick={() => setActiveSev(sev)}
                >
                  {sev}
                </DdgButton>
              ))}
            </div>
          </div>
        </header>

        {/* Main Split: Live Log Tail Stream + Structured JSON Inspector & Incident Notebook */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--ddg-surface-card)",
              borderColor: "var(--ddg-border)",
              borderRadius: "var(--ddg-radius-sm)",
              boxShadow: "var(--ddg-shadow-card)",
            }}
            className="min-w-0 space-y-3 border p-4 lg:col-span-7"
          >
            <DdgSectionHeader
              kicker={isZh ? "实时日志尾流" : "LIVE LOG TAIL"}
              title={
                isZh
                  ? `匹配事件流 (${visibleLogs.length} / ${LOG_EVENTS.length})`
                  : `Matched Event Stream (${visibleLogs.length} / ${LOG_EVENTS.length})`
              }
              liveLabel={streaming ? "LIVE" : undefined}
              action={
                <DdgButton
                  size="sm"
                  variant="ghost"
                  leftIcon={<DdgIcon icon={RotateCcw} size="xs" />}
                  onClick={resetQuery}
                >
                  {isZh ? "重置查询" : "Reset"}
                </DdgButton>
              }
            />

            {visibleLogs.length === 0 ? (
              <DdgAlert
                tone="warn"
                title={isZh ? "未检索到匹配的日志帧" : "Zero Log Frames Matched"}
                action={
                  <DdgButton size="sm" variant="primary" onClick={resetQuery}>
                    {isZh ? "恢复全部流" : "Restore Stream"}
                  </DdgButton>
                }
              >
                {isZh
                  ? "请调整严重级别过滤或清空查询关键词。"
                  : "Relax the severity filter or reset the facet query expression."}
              </DdgAlert>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-[12px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--ddg-surface-elevated)",
                        borderBottomColor: "var(--ddg-border)",
                        color: "var(--ddg-ink-muted)",
                      }}
                      className="border-b text-[10.5px] font-bold tracking-[0.05em] uppercase"
                    >
                      <th className="px-2.5 py-2">UTC</th>
                      <th className="px-2.5 py-2">{isZh ? "级别" : "Level"}</th>
                      <th className="px-2.5 py-2">{isZh ? "服务" : "Service"}</th>
                      <th className="px-2.5 py-2">{isZh ? "事件摘要" : "Message"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleLogs.map((ev) => {
                      const active = ev.id === selectedLog.id;
                      return (
                        <tr
                          key={ev.id}
                          onClick={() => setSelectedId(ev.id)}
                          style={{
                            borderBottomColor: "var(--ddg-border)",
                            backgroundColor: active ? "var(--ddg-primary-soft)" : "transparent",
                          }}
                          className="cursor-pointer border-b last:border-b-0"
                        >
                          <td
                            style={{
                              fontFamily: "var(--ddg-font-mono)",
                              color: "var(--ddg-ink-muted)",
                            }}
                            className="ddg-tabular px-2.5 py-2 whitespace-nowrap"
                          >
                            {ev.ts}
                          </td>
                          <td className="px-2.5 py-2">
                            <DdgBadge tone={sevTone(ev.severity)} mono>
                              {ev.severity}
                            </DdgBadge>
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--ddg-font-mono)",
                              color: "var(--ddg-primary-ink)",
                            }}
                            className="px-2.5 py-2 font-semibold whitespace-nowrap"
                          >
                            {ev.service}
                          </td>
                          <td
                            style={{ color: "var(--ddg-ink)" }}
                            className="px-2.5 py-2 leading-[1.45]"
                          >
                            {isZh ? ev.messageZh : ev.messageEn}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Right Rail: Structured JSON Inspector + Incident Runbook Notebook */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div
              style={{
                backgroundColor: "var(--ddg-surface-card)",
                borderColor: "var(--ddg-border)",
                borderRadius: "var(--ddg-radius-sm)",
                boxShadow: "var(--ddg-shadow-card)",
              }}
              className="space-y-3 border p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ color: "var(--ddg-primary-ink)" }}
                  className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.08em] uppercase"
                >
                  <DdgIcon icon={FileCode2} size="xs" />
                  <span>{isZh ? "结构化 JSON 日志帧" : "STRUCTURED JSON FRAME"}</span>
                </span>
                <DdgBadge tone={sevTone(selectedLog.severity)} mono>
                  {selectedLog.traceId}
                </DdgBadge>
              </div>

              <pre
                style={{
                  backgroundColor: "var(--ddg-surface-inset)",
                  borderColor: "var(--ddg-border)",
                  color: "var(--ddg-ink)",
                  fontFamily: "var(--ddg-font-mono)",
                  borderRadius: "var(--ddg-radius-xs)",
                }}
                className="overflow-x-auto border p-3 text-[11px] leading-[1.55]"
              >
                {JSON.stringify(selectedLog.payload, null, 2)}
              </pre>
            </div>

            <div
              style={{
                backgroundColor: "var(--ddg-surface-card)",
                borderColor: "var(--ddg-border)",
                borderRadius: "var(--ddg-radius-sm)",
                boxShadow: "var(--ddg-shadow-card)",
              }}
              className="space-y-3 border p-4"
            >
              <div className="flex items-center gap-1.5 text-[12.5px] font-bold">
                <DdgIcon icon={Terminal} size="sm" />
                <span>{isZh ? "值班故障复盘笔记" : "On-Call Incident Notebook"}</span>
              </div>

              <form onSubmit={handleAddNote} className="flex flex-wrap gap-2">
                <div className="min-w-0 flex-1">
                  <DdgQueryInput
                    id="ddg-note-input"
                    label={isZh ? "追加排查结论" : "Append Investigation Note"}
                    value={noteInput}
                    onChange={setNoteInput}
                    mono={false}
                    placeholder={
                      isZh ? "记录根因假设或回滚版本号..." : "Record hypothesis or rollback SHA..."
                    }
                  />
                </div>
                <div className="self-end">
                  <DdgButton
                    type="submit"
                    variant="primary"
                    leftIcon={<DdgIcon icon={Plus} size="xs" />}
                  >
                    {isZh ? "写入" : "Add"}
                  </DdgButton>
                </div>
              </form>

              <div className="space-y-2">
                {notes.map((n) => (
                  <div
                    key={n.id}
                    style={{
                      backgroundColor: "var(--ddg-surface-elevated)",
                      borderColor: "var(--ddg-border)",
                      borderRadius: "var(--ddg-radius-xs)",
                    }}
                    className="border p-2.5"
                  >
                    <div
                      style={{
                        color: "var(--ddg-primary-ink)",
                        fontFamily: "var(--ddg-font-mono)",
                      }}
                      className="text-[10px] font-bold"
                    >
                      {n.author}
                    </div>
                    <div
                      style={{ color: "var(--ddg-ink-secondary)" }}
                      className="mt-1 text-[12px] leading-[1.55]"
                    >
                      {n.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
