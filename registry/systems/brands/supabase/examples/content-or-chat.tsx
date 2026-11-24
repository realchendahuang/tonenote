import { Activity, Globe, Radio, Send, Zap } from "lucide-react";
import * as React from "react";
import {
  SupabaseButton,
  SupabaseCodeBlock,
  SupabaseIcon,
  SupabaseMethodBadge,
  SupabaseRlsBadge,
  SupabaseSegmentedControl,
  type SupabaseLocale,
  type SupabaseMethodType,
} from "../primitives";

interface RealtimeEvent {
  id: string;
  event: SupabaseMethodType;
  channel: string;
  time: string;
  latencyMs: number;
  summaryZh: string;
  summaryEn: string;
  payload: string;
}

const INITIAL_EVENTS: RealtimeEvent[] = [
  {
    id: "rt-1",
    event: "INSERT",
    channel: "realtime:public:orders",
    time: "08:40:12.104",
    latencyMs: 12,
    summaryZh: "新订单写入并推送至 248 个订阅客户端",
    summaryEn: "New order row streamed to 248 subscribed peers",
    payload: `{
  "schema": "public",
  "table": "orders",
  "commit_timestamp": "2026-11-22T08:40:12Z",
  "new": { "id": "ord_904", "plan": "pro", "amount_cents": 2500 }
}`,
  },
  {
    id: "rt-2",
    event: "UPDATE",
    channel: "realtime:public:projects",
    time: "08:39:48.522",
    latencyMs: 15,
    summaryZh: "RLS 策略变更同步至边缘节点缓存",
    summaryEn: "RLS policy toggle synced to edge authorization cache",
    payload: `{
  "schema": "public",
  "table": "projects",
  "old": { "rls_enabled": false },
  "new": { "id": "prj_9a2f", "rls_enabled": true }
}`,
  },
  {
    id: "rt-3",
    event: "BROADCAST",
    channel: "presence:studio-room",
    time: "08:38:03.890",
    latencyMs: 9,
    summaryZh: "协作光标广播 · 4 位工程师正在编辑 SQL",
    summaryEn: "Collaborative cursor broadcast · 4 engineers in SQL studio",
    payload: `{
  "type": "broadcast",
  "event": "cursor_sync",
  "payload": { "user": "lin.dev", "tab": "004_rls.sql", "line": 14 }
}`,
  },
];

interface EdgeLogItem {
  id: string;
  fnName: string;
  method: SupabaseMethodType;
  status: 200 | 201 | 401;
  region: string;
  ms: number;
  time: string;
  noteZh: string;
  noteEn: string;
}

const EDGE_LOGS: EdgeLogItem[] = [
  {
    id: "eg-1",
    fnName: "stripe-webhook",
    method: "POST",
    status: 200,
    region: "sin1",
    ms: 18,
    time: "08:40:11",
    noteZh: "签名校验通过 · 更新订阅账期",
    noteEn: "Signature verified · subscription period updated",
  },
  {
    id: "eg-2",
    fnName: "embed-documents",
    method: "POST",
    status: 201,
    region: "iad1",
    ms: 42,
    time: "08:39:54",
    noteZh: "生成 384 维向量并写入 pgvector",
    noteEn: "Generated 384-dim embedding into pgvector",
  },
  {
    id: "eg-3",
    fnName: "admin-export",
    method: "GET",
    status: 401,
    region: "fra1",
    ms: 4,
    time: "08:39:21",
    noteZh: "缺少有效 JWT · RLS 策略拦截请求",
    noteEn: "Missing valid JWT · blocked by RLS guard",
  },
  {
    id: "eg-4",
    fnName: "og-card-render",
    method: "GET",
    status: 200,
    region: "hnd1",
    ms: 29,
    time: "08:38:45",
    noteZh: "边缘缓存命中 · 返回 WebP 图像",
    noteEn: "Edge cache hit · returned optimized WebP",
  },
];

export default function SupabaseContentOrChat({ locale = "zh" }: { locale?: SupabaseLocale }) {
  const isZh = locale === "zh";

  const [events, setEvents] = React.useState<RealtimeEvent[]>(INITIAL_EVENTS);
  const [selectedEventId, setSelectedEventId] = React.useState<string>(INITIAL_EVENTS[0].id);
  const [statusFilter, setStatusFilter] = React.useState<"all" | "2xx" | "4xx">("all");

  const selectedEvent = events.find((e) => e.id === selectedEventId) ?? events[0];

  const emitEvent = (kind: "INSERT" | "UPDATE" | "BROADCAST") => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    const ms = String(now.getMilliseconds()).padStart(3, "0");
    const id = `rt-${Date.now()}`;
    const seq = events.length + 1;

    const newEv: RealtimeEvent =
      kind === "INSERT"
        ? {
            id,
            event: "INSERT",
            channel: "realtime:public:orders",
            time: `${hh}:${mm}:${ss}.${ms}`,
            latencyMs: 11,
            summaryZh: `实时写入模拟订单 #${900 + seq} · WAL 广播成功`,
            summaryEn: `Inserted simulated order #${900 + seq} · WAL broadcast OK`,
            payload: `{\n  "schema": "public",\n  "table": "orders",\n  "new": { "id": "ord_${900 + seq}", "status": "paid", "rls": true }\n}`,
          }
        : kind === "UPDATE"
          ? {
              id,
              event: "UPDATE",
              channel: "realtime:public:projects",
              time: `${hh}:${mm}:${ss}.${ms}`,
              latencyMs: 14,
              summaryZh: `更新实例连接配额并刷新边缘节点`,
              summaryEn: `Updated pooler quota and refreshed edge nodes`,
              payload: `{\n  "schema": "public",\n  "table": "projects",\n  "new": { "id": "prj_9a2f", "pool_size": ${40 + seq * 5} }\n}`,
            }
          : {
              id,
              event: "BROADCAST",
              channel: "presence:studio-room",
              time: `${hh}:${mm}:${ss}.${ms}`,
              latencyMs: 8,
              summaryZh: `低延迟 Broadcast 心跳已送达全部节点`,
              summaryEn: `Low-latency Broadcast ping delivered to all peers`,
              payload: `{\n  "type": "broadcast",\n  "event": "heartbeat",\n  "payload": { "seq": ${seq}, "region": "sin1" }\n}`,
            };

    setEvents((prev) => [newEv, ...prev].slice(0, 8));
    setSelectedEventId(id);
  };

  const filteredEdgeLogs = EDGE_LOGS.filter((log) => {
    if (statusFilter === "2xx") return log.status < 400;
    if (statusFilter === "4xx") return log.status >= 400;
    return true;
  });

  return (
    <div
      style={{ backgroundColor: "var(--sup-bg)", color: "var(--sup-ink)" }}
      className="sup-root min-h-full p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Realtime Connection Telemetry Banner */}
        <div className="sup-panel flex flex-wrap items-center justify-between gap-3 rounded-[10px] p-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span
                style={{ backgroundColor: "var(--sup-brand)" }}
                className="sup-realtime-ring absolute inline-flex h-full w-full rounded-full"
              />
              <span
                style={{ backgroundColor: "var(--sup-brand)" }}
                className="relative inline-flex h-2.5 w-2.5 rounded-full"
              />
            </span>
            <div className="min-w-0">
              <h1 className="sup-display truncate text-base font-semibold sm:text-lg">
                {isZh
                  ? "Realtime 实时事件流与 Edge Functions 日志"
                  : "Realtime Event Stream & Edge Function Logs"}
              </h1>
              <div
                style={{ color: "var(--sup-ink-muted)" }}
                className="sup-mono truncate text-[11px]"
              >
                wss://prod-pg17.supaforge.dev/realtime/v1 · p50 12ms · p99 38ms
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SupabaseButton variant="emerald" size="xs" onClick={() => emitEvent("INSERT")}>
              <SupabaseIcon icon={Send} size="xs" />
              <span>{isZh ? "触发 INSERT" : "Emit INSERT"}</span>
            </SupabaseButton>
            <SupabaseButton variant="surface" size="xs" onClick={() => emitEvent("UPDATE")}>
              <SupabaseIcon icon={Activity} size="xs" />
              <span>{isZh ? "触发 UPDATE" : "Emit UPDATE"}</span>
            </SupabaseButton>
            <SupabaseButton variant="surface" size="xs" onClick={() => emitEvent("BROADCAST")}>
              <SupabaseIcon icon={Radio} size="xs" />
              <span>Broadcast</span>
            </SupabaseButton>
          </div>
        </div>

        {/* Main 2-Column Realtime Stream + JSON Inspector */}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          {/* Realtime Event Stream Feed */}
          <section className="sup-panel min-w-0 overflow-hidden rounded-[10px]">
            <div
              style={{
                backgroundColor: "var(--sup-bg-panel)",
                borderColor: "var(--sup-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <SupabaseIcon icon={Radio} size="xs" className="text-[var(--sup-brand-text)]" />
                <span>{isZh ? "Postgres WAL 与广播流" : "Postgres Changes & Broadcast"}</span>
              </span>
              <span style={{ color: "var(--sup-ink-muted)" }} className="sup-mono text-[11px]">
                {events.length} {isZh ? "条实时事件" : "events"}
              </span>
            </div>

            <div className="divide-y divide-[var(--sup-border-subtle)]">
              {events.map((ev) => {
                const active = ev.id === selectedEvent.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setSelectedEventId(ev.id)}
                    style={{
                      backgroundColor: active ? "var(--sup-bg-hover)" : "transparent",
                    }}
                    className="sup-row-hover flex w-full min-w-0 items-start justify-between gap-3 px-4 py-3 text-left"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <SupabaseMethodBadge method={ev.event} />
                        <span className="sup-mono truncate text-xs font-medium text-[var(--sup-ink)]">
                          {ev.channel}
                        </span>
                      </div>
                      <div style={{ color: "var(--sup-ink-muted)" }} className="truncate text-xs">
                        {isZh ? ev.summaryZh : ev.summaryEn}
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <div
                        style={{ color: "var(--sup-ink-muted)" }}
                        className="sup-mono text-[10.5px]"
                      >
                        {ev.time}
                      </div>
                      <div
                        style={{ color: "var(--sup-brand-text)" }}
                        className="sup-mono mt-0.5 text-[10.5px]"
                      >
                        {ev.latencyMs} ms
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Selected Event JSON Payload Inspector */}
          <aside className="sup-panel flex min-w-0 flex-col justify-between gap-4 rounded-[10px] p-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold">
                  {isZh ? "事件载荷检查器" : "Event Payload Inspector"}
                </span>
                <SupabaseRlsBadge tone="protected">
                  {isZh ? "JWT 鉴权通过" : "JWT Authorized"}
                </SupabaseRlsBadge>
              </div>

              <SupabaseCodeBlock
                title={selectedEvent.channel}
                badge={selectedEvent.event}
                copyLabel={isZh ? "复制 JSON" : "Copy JSON"}
                copiedLabel={isZh ? "已复制" : "Copied"}
                code={selectedEvent.payload}
              />
            </div>

            <div
              style={{
                backgroundColor: "var(--sup-bg-panel)",
                borderColor: "var(--sup-border)",
              }}
              className="grid grid-cols-3 gap-2 rounded-[8px] border p-3 text-center"
            >
              <div>
                <div style={{ color: "var(--sup-ink-muted)" }} className="text-[10.5px]">
                  {isZh ? "端到端延迟" : "Latency"}
                </div>
                <div
                  style={{ color: "var(--sup-brand-text)" }}
                  className="sup-mono mt-0.5 text-sm font-semibold"
                >
                  {selectedEvent.latencyMs}ms
                </div>
              </div>
              <div>
                <div style={{ color: "var(--sup-ink-muted)" }} className="text-[10.5px]">
                  {isZh ? "活跃连接" : "Peers"}
                </div>
                <div className="sup-mono mt-0.5 text-sm font-semibold">248</div>
              </div>
              <div>
                <div style={{ color: "var(--sup-ink-muted)" }} className="text-[10.5px]">
                  {isZh ? "WAL 槽位" : "WAL Lag"}
                </div>
                <div className="sup-mono mt-0.5 text-sm font-semibold">0.4ms</div>
              </div>
            </div>
          </aside>
        </div>

        {/* Edge Functions Invocation Logs Panel */}
        <section className="sup-panel min-w-0 overflow-hidden rounded-[10px]">
          <div
            style={{
              backgroundColor: "var(--sup-bg-panel)",
              borderColor: "var(--sup-border)",
            }}
            className="flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-2.5"
          >
            <div className="flex items-center gap-2">
              <SupabaseIcon icon={Zap} size="xs" className="text-[var(--sup-brand-text)]" />
              <span className="text-xs font-semibold">
                {isZh ? "Edge Functions 边缘函数调用日志" : "Edge Functions Invocation Logs"}
              </span>
            </div>

            <SupabaseSegmentedControl
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { value: "all", label: isZh ? "全部状态" : "All" },
                { value: "2xx", label: "2xx OK" },
                { value: "4xx", label: "401 RLS" },
              ]}
            />
          </div>

          <div className="divide-y divide-[var(--sup-border-subtle)]">
            {filteredEdgeLogs.map((log) => {
              const isErr = log.status >= 400;
              return (
                <div
                  key={log.id}
                  className="sup-row-hover flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs"
                >
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <span
                      style={{
                        backgroundColor: isErr ? "var(--sup-red-soft)" : "var(--sup-brand-soft)",
                        color: isErr ? "var(--sup-red)" : "var(--sup-brand-text)",
                      }}
                      className="sup-mono rounded-[4px] px-1.5 py-0.5 text-[11px] font-semibold"
                    >
                      {log.status}
                    </span>
                    <SupabaseMethodBadge method={log.method} />
                    <span className="sup-mono font-semibold">/functions/v1/{log.fnName}</span>
                    <span style={{ color: "var(--sup-ink-muted)" }} className="truncate">
                      · {isZh ? log.noteZh : log.noteEn}
                    </span>
                  </div>

                  <div
                    style={{ color: "var(--sup-ink-muted)" }}
                    className="sup-mono flex shrink-0 items-center gap-3 text-[11px]"
                  >
                    <span className="inline-flex items-center gap-1">
                      <SupabaseIcon icon={Globe} size="xs" />
                      <span>{log.region}</span>
                    </span>
                    <span>{log.ms}ms</span>
                    <span>{log.time}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
