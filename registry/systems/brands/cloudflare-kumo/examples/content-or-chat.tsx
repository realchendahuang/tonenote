import { Check, ChevronRight, Copy, Pause, Play, Radio, Terminal } from "lucide-react";
import * as React from "react";
import {
  EdgeLoomMark,
  KmoBadge,
  KmoButton,
  KmoKeyValue,
  KmoPanel,
  KmoTabs,
  type KmoTone,
} from "../primitives";

type HttpMethod = "GET" | "POST" | "DELETE";
type ColoCode = "NRT" | "FRA" | "SJC" | "IAD";

interface TraceEvent {
  rayId: string;
  colo: ColoCode;
  method: HttpMethod;
  path: string;
  status: number;
  cpuMs: number;
  tlsMs: number;
  wafMs: number;
  kvMs: number;
  waf: string;
  tone: KmoTone;
  cache: string;
  timestamp: string;
  userAgent: string;
}

const INITIAL_TRACES: TraceEvent[] = [
  {
    rayId: "8f2a9c1b-NRT",
    colo: "NRT",
    method: "GET",
    path: "/v2/catalog/edge-nodes",
    status: 200,
    cpuMs: 0.94,
    tlsMs: 0.42,
    wafMs: 0.19,
    kvMs: 0.33,
    waf: "PASS",
    tone: "success",
    cache: "HIT",
    timestamp: "11:28:04.112Z",
    userAgent: "EdgeLoom-SDK/4.2 (Node 22)",
  },
  {
    rayId: "8f2a9c4e-FRA",
    colo: "FRA",
    method: "POST",
    path: "/v2/oauth/token/introspect",
    status: 200,
    cpuMs: 1.42,
    tlsMs: 0.51,
    wafMs: 0.24,
    kvMs: 0.67,
    waf: "PASS",
    tone: "brand",
    cache: "DYNAMIC",
    timestamp: "11:28:05.840Z",
    userAgent: "curl/8.7.1",
  },
  {
    rayId: "8f2a9c8a-SJC",
    colo: "SJC",
    method: "GET",
    path: "/admin/../../etc/passwd",
    status: 403,
    cpuMs: 0.31,
    tlsMs: 0.38,
    wafMs: 0.28,
    kvMs: 0,
    waf: "WAF-BLOCK",
    tone: "danger",
    cache: "BYPASS",
    timestamp: "11:28:06.219Z",
    userAgent: "python-requests/2.31",
  },
  {
    rayId: "8f2a9d02-IAD",
    colo: "IAD",
    method: "POST",
    path: "/login/verify",
    status: 429,
    cpuMs: 0.56,
    tlsMs: 0.45,
    wafMs: 0.31,
    kvMs: 0.12,
    waf: "CHALLENGE",
    tone: "warning",
    cache: "DYNAMIC",
    timestamp: "11:28:07.004Z",
    userAgent: "Mozilla/5.0 HeadlessChrome/128",
  },
  {
    rayId: "8f2a9d3f-NRT",
    colo: "NRT",
    method: "GET",
    path: "/r2/releases/cli-v4.8.tar.gz",
    status: 200,
    cpuMs: 1.18,
    tlsMs: 0.39,
    wafMs: 0.16,
    kvMs: 0.63,
    waf: "PASS",
    tone: "info",
    cache: "HIT",
    timestamp: "11:28:08.514Z",
    userAgent: "wrangler/3.86.0",
  },
];

export default function KumoContentExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [traces, setTraces] = React.useState<TraceEvent[]>(INITIAL_TRACES);
  const [filterMode, setFilterMode] = React.useState<"all" | "2xx" | "blocked" | "hit">("all");
  const [selectedRay, setSelectedRay] = React.useState<string>(INITIAL_TRACES[0].rayId);
  const [env, setEnv] = React.useState<"production" | "staging" | "canary">("production");
  const [streaming, setStreaming] = React.useState(true);
  const [simMethod, setSimMethod] = React.useState<HttpMethod>("GET");
  const [simColo, setSimColo] = React.useState<ColoCode>("NRT");
  const [simPath, setSimPath] = React.useState("/v2/workers/health");
  const [inspectorTab, setInspectorTab] = React.useState<"waterfall" | "headers" | "json">(
    "waterfall"
  );
  const [copiedRay, setCopiedRay] = React.useState(false);

  const visible = traces.filter((t) => {
    if (filterMode === "2xx") return t.status >= 200 && t.status < 300;
    if (filterMode === "blocked") return t.status >= 400;
    if (filterMode === "hit") return t.cache === "HIT";
    return true;
  });

  const current = traces.find((t) => t.rayId === selectedRay) ?? visible[0] ?? traces[0];
  const totalMs = Math.max(0.1, current.tlsMs + current.wafMs + current.cpuMs + current.kvMs);

  const simulateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPath = simPath.trim() || "/v2/workers/health";
    const blocked =
      cleanPath.includes("..") || cleanPath.includes("admin") || cleanPath.includes(".env");
    const rateLimited = cleanPath.includes("login") && simMethod === "POST";
    const nextRay = `8f2a9e${traces.length + 10}-${simColo}`;
    const nextEvent: TraceEvent = {
      rayId: nextRay,
      colo: simColo,
      method: simMethod,
      path: cleanPath,
      status: blocked ? 403 : rateLimited ? 429 : 200,
      cpuMs: blocked ? 0.28 : 0.87,
      tlsMs: 0.41,
      wafMs: blocked ? 0.26 : 0.18,
      kvMs: blocked ? 0 : 0.34,
      waf: blocked ? "WAF-BLOCK" : rateLimited ? "CHALLENGE" : "PASS",
      tone: blocked ? "danger" : rateLimited ? "warning" : "success",
      cache: blocked ? "BYPASS" : simMethod === "GET" ? "HIT" : "DYNAMIC",
      timestamp: "11:28:12.408Z",
      userAgent: "EdgeLoom-Tail-Probe/1.0",
    };
    setTraces((prev) => [nextEvent, ...prev]);
    setSelectedRay(nextRay);
  };

  const handleCopyRay = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(current.rayId).catch(() => {});
    }
    setCopiedRay(true);
    window.setTimeout(() => setCopiedRay(false), 1400);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--kmo-bg)",
        color: "var(--kmo-ink)",
        fontFamily: "var(--kmo-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Workers Real-Time Logs Console Header */}
      <header
        style={{
          backgroundColor: "var(--kmo-surface)",
          borderColor: "var(--kmo-hairline)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <EdgeLoomMark className="h-7 w-7" />
            <div className="min-w-0">
              <nav
                aria-label="Breadcrumb"
                style={{ fontFamily: "var(--kmo-font-mono)" }}
                className="flex items-center gap-1 text-[11px] text-[var(--kmo-ink-muted)]"
              >
                <span>Workers & Pages</span>
                <ChevronRight size={11} />
                <span>graphql-kv-router</span>
                <ChevronRight size={11} />
                <span className="text-[var(--kmo-ink)]">tail</span>
              </nav>
              <h1
                style={{ fontFamily: "var(--kmo-font-display)" }}
                className="text-sm font-bold tracking-[-0.015em] sm:text-base"
              >
                {isZh
                  ? "Edge Tail 实时请求追踪与瀑布流"
                  : "Workers Real-Time Logs & Trace Waterfall"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              style={{
                backgroundColor: "var(--kmo-recessed)",
                borderColor: "var(--kmo-hairline)",
                borderRadius: "var(--kmo-radius-sm)",
              }}
              className="inline-flex items-center gap-1 border p-0.5"
            >
              {(["production", "staging", "canary"] as const).map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEnv(e)}
                  style={{
                    backgroundColor: env === e ? "var(--kmo-surface)" : "transparent",
                    color: env === e ? "var(--kmo-primary-ink)" : "var(--kmo-ink-muted)",
                    borderRadius: "var(--kmo-radius-xs)",
                    fontFamily: "var(--kmo-font-mono)",
                  }}
                  className="kmo-ctrl kmo-focus cursor-pointer px-2 py-1 text-[11px] font-semibold"
                >
                  {e}
                </button>
              ))}
            </div>

            <KmoButton variant="outline" size="sm" onClick={() => setStreaming((s) => !s)}>
              {streaming ? <Pause size={12} /> : <Play size={12} />}
              <span>{streaming ? (isZh ? "暂停流" : "Pause") : isZh ? "继续流" : "Resume"}</span>
            </KmoButton>

            <KmoBadge tone={streaming ? "brand" : "neutral"} dot pulse={streaming} mono>
              {streaming ? "WSS · LIVE" : "PAUSED"}
            </KmoBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* Interactive Edge Request Dry-Run Simulator Bar */}
        <KmoPanel bodyClassName="p-3.5 sm:p-4">
          <form
            onSubmit={simulateRequest}
            className="flex flex-col gap-2.5 lg:flex-row lg:items-center"
          >
            <div className="flex items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--kmo-recessed)",
                  borderColor: "var(--kmo-hairline)",
                  borderRadius: "var(--kmo-radius-sm)",
                }}
                className="inline-flex border p-0.5"
              >
                {(["GET", "POST", "DELETE"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSimMethod(m)}
                    style={{
                      backgroundColor: simMethod === m ? "var(--kmo-surface)" : "transparent",
                      color: simMethod === m ? "var(--kmo-primary-ink)" : "var(--kmo-ink-muted)",
                      borderRadius: "var(--kmo-radius-xs)",
                      fontFamily: "var(--kmo-font-mono)",
                    }}
                    className="kmo-ctrl kmo-focus cursor-pointer px-2 py-1 text-xs font-semibold"
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div
                style={{
                  backgroundColor: "var(--kmo-recessed)",
                  borderColor: "var(--kmo-hairline)",
                  borderRadius: "var(--kmo-radius-sm)",
                }}
                className="inline-flex border p-0.5"
              >
                {(["NRT", "FRA", "SJC", "IAD"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSimColo(c)}
                    style={{
                      backgroundColor: simColo === c ? "var(--kmo-surface)" : "transparent",
                      color: simColo === c ? "var(--kmo-ink)" : "var(--kmo-ink-muted)",
                      borderRadius: "var(--kmo-radius-xs)",
                      fontFamily: "var(--kmo-font-mono)",
                    }}
                    className="kmo-ctrl kmo-focus cursor-pointer px-2 py-1 text-xs font-semibold"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--kmo-code)",
                borderColor: "var(--kmo-line)",
                borderRadius: "var(--kmo-radius-sm)",
              }}
              className="kmo-focus flex h-9 min-w-0 flex-1 items-center gap-2 border px-3"
            >
              <Terminal
                size={14}
                style={{ color: "var(--kmo-primary-ink)" }}
                className="shrink-0"
              />
              <span
                style={{ fontFamily: "var(--kmo-font-mono)" }}
                className="hidden shrink-0 text-xs text-[var(--kmo-ink-muted)] sm:inline"
              >
                https://api.edgeloom.dev
              </span>
              <input
                type="text"
                value={simPath}
                onChange={(e) => setSimPath(e.target.value)}
                aria-label="Simulated edge request path"
                style={{ fontFamily: "var(--kmo-font-mono)" }}
                className="h-full w-full min-w-0 bg-transparent text-xs text-[var(--kmo-ink)] outline-none"
              />
            </div>

            <KmoButton type="submit" variant="primary" size="md">
              <Play size={13} />
              <span>{isZh ? "发送边缘探测" : "Send to Edge"}</span>
            </KmoButton>
          </form>
        </KmoPanel>

        {/* Split-Pane Live Tail Stream + Sub-ms Waterfall & JSON Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <KmoPanel
            className="lg:col-span-7"
            header={
              <span className="inline-flex items-center gap-2">
                <Radio size={15} style={{ color: "var(--kmo-primary-ink)" }} />
                <span>{isZh ? `wrangler tail --env ${env}` : `wrangler tail --env ${env}`}</span>
              </span>
            }
            extra={
              <div className="flex flex-wrap items-center gap-1">
                {(
                  [
                    { id: "all", label: "all" },
                    { id: "2xx", label: "2xx" },
                    { id: "blocked", label: "4xx/WAF" },
                    { id: "hit", label: "HIT" },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilterMode(f.id)}
                    style={{
                      backgroundColor:
                        filterMode === f.id ? "var(--kmo-primary-soft)" : "var(--kmo-recessed)",
                      color:
                        filterMode === f.id ? "var(--kmo-primary-ink)" : "var(--kmo-ink-secondary)",
                      borderRadius: "var(--kmo-radius-xs)",
                      fontFamily: "var(--kmo-font-mono)",
                    }}
                    className="kmo-ctrl kmo-focus cursor-pointer px-2 py-0.5 text-xs font-medium"
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            }
            bodyClassName="p-0"
          >
            <div className="divide-y divide-[var(--kmo-hairline)]">
              {visible.map((ev) => {
                const active = ev.rayId === current.rayId;
                return (
                  <button
                    key={ev.rayId}
                    type="button"
                    onClick={() => setSelectedRay(ev.rayId)}
                    style={{
                      backgroundColor: active ? "var(--kmo-primary-soft)" : "transparent",
                    }}
                    className="kmo-ctrl kmo-focus flex w-full cursor-pointer flex-wrap items-center justify-between gap-2 px-4 py-3 text-left"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <KmoBadge tone={ev.tone} mono>
                        {ev.status}
                      </KmoBadge>
                      <span
                        style={{ fontFamily: "var(--kmo-font-mono)" }}
                        className="shrink-0 text-xs font-semibold text-[var(--kmo-ink-muted)]"
                      >
                        {ev.colo}
                      </span>
                      <span
                        style={{ fontFamily: "var(--kmo-font-mono)" }}
                        className="truncate text-xs font-medium text-[var(--kmo-ink)]"
                      >
                        {ev.method} {ev.path}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-xs text-[var(--kmo-ink-muted)]">
                      <span className="kmo-tabular">{ev.cpuMs.toFixed(2)} ms</span>
                      <KmoBadge tone="neutral" mono>
                        {ev.waf}
                      </KmoBadge>
                    </div>
                  </button>
                );
              })}
            </div>
          </KmoPanel>

          {/* Right Ray Inspector with Execution Waterfall / Headers / JSON Tabs */}
          <KmoPanel
            tier="elevated"
            className="lg:col-span-5"
            header={
              <span style={{ fontFamily: "var(--kmo-font-mono)" }} className="text-xs sm:text-sm">
                Ray · {current.rayId}
              </span>
            }
            extra={
              <KmoButton variant="outline" size="sm" onClick={handleCopyRay}>
                {copiedRay ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedRay ? (isZh ? "已复制" : "Copied") : "Ray ID"}</span>
              </KmoButton>
            }
          >
            <div className="space-y-4">
              <KmoTabs
                value={inspectorTab}
                onChange={setInspectorTab}
                items={[
                  { id: "waterfall", label: isZh ? "耗时瀑布" : "Waterfall" },
                  { id: "headers", label: isZh ? "请求头" : "Headers" },
                  { id: "json", label: "JSON" },
                ]}
              />

              {inspectorTab === "waterfall" ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    {[
                      { k: isZh ? "边缘节点" : "Edge PoP", v: current.colo },
                      { k: isZh ? "总边缘耗时" : "Total Edge Time", v: `${totalMs.toFixed(2)} ms` },
                      { k: isZh ? "WAF 裁决" : "WAF Verdict", v: current.waf },
                      { k: isZh ? "缓存状态" : "Cache Status", v: current.cache },
                    ].map((item) => (
                      <div
                        key={item.k}
                        style={{
                          backgroundColor: "var(--kmo-recessed)",
                          borderColor: "var(--kmo-hairline)",
                          borderRadius: "var(--kmo-radius-xs)",
                        }}
                        className="border p-2.5"
                      >
                        <div className="text-[11px] text-[var(--kmo-ink-muted)]">{item.k}</div>
                        <div
                          style={{ fontFamily: "var(--kmo-font-mono)" }}
                          className="kmo-tabular mt-0.5 font-semibold text-[var(--kmo-ink)]"
                        >
                          {item.v}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Sub-millisecond Edge Execution Waterfall */}
                  <div
                    style={{
                      backgroundColor: "var(--kmo-code)",
                      borderColor: "var(--kmo-hairline)",
                      borderRadius: "var(--kmo-radius-sm)",
                    }}
                    className="space-y-2.5 border p-3"
                  >
                    <div className="text-[11px] font-semibold text-[var(--kmo-ink-muted)] uppercase">
                      {isZh ? "边缘阶段耗时分解" : "Edge Execution Phases"}
                    </div>
                    {[
                      {
                        phase: "TLS 1.3 / QUIC",
                        ms: current.tlsMs,
                        color: "var(--kmo-info-ink)",
                      },
                      {
                        phase: "WAF Ruleset Eval",
                        ms: current.wafMs,
                        color: current.waf === "PASS" ? "var(--kmo-success)" : "var(--kmo-danger)",
                      },
                      {
                        phase: "Worker V8 Isolate",
                        ms: current.cpuMs,
                        color: "var(--kmo-signal)",
                      },
                      {
                        phase: "Tiered KV / R2 Read",
                        ms: current.kvMs,
                        color: "var(--kmo-ai-ink)",
                      },
                    ].map((row) => {
                      const pct = Math.max(row.ms > 0 ? 6 : 0, (row.ms / totalMs) * 100);
                      return (
                        <div key={row.phase} className="space-y-1">
                          <div className="flex items-center justify-between font-mono text-[11px]">
                            <span className="text-[var(--kmo-ink-secondary)]">{row.phase}</span>
                            <span className="kmo-tabular font-semibold text-[var(--kmo-ink)]">
                              {row.ms.toFixed(2)} ms
                            </span>
                          </div>
                          <div
                            style={{
                              backgroundColor: "var(--kmo-recessed)",
                              borderRadius: "var(--kmo-radius-xs)",
                            }}
                            className="h-1.5 w-full overflow-hidden"
                          >
                            <div
                              style={{
                                width: `${pct}%`,
                                backgroundColor: row.color,
                              }}
                              className="h-full"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : inspectorTab === "headers" ? (
                <div
                  style={{
                    backgroundColor: "var(--kmo-code)",
                    borderColor: "var(--kmo-hairline)",
                    borderRadius: "var(--kmo-radius-sm)",
                  }}
                  className="border px-3 py-1"
                >
                  <KmoKeyValue label="cf-ray" value={current.rayId} />
                  <KmoKeyValue label="cf-cache-status" value={current.cache} />
                  <KmoKeyValue label="x-edge-env" value={env} />
                  <KmoKeyValue label="x-waf-verdict" value={current.waf} />
                  <KmoKeyValue label="user-agent" value={current.userAgent} />
                  <KmoKeyValue label="alt-svc" value='h3=":443"; ma=86400' />
                </div>
              ) : (
                <pre
                  style={{
                    backgroundColor: "var(--kmo-code)",
                    borderColor: "var(--kmo-hairline)",
                    borderRadius: "var(--kmo-radius-sm)",
                    fontFamily: "var(--kmo-font-mono)",
                  }}
                  className="overflow-x-auto border p-3 text-xs leading-relaxed text-[var(--kmo-ink)]"
                >{`{
  "rayId": "${current.rayId}",
  "env": "${env}",
  "colo": "${current.colo}",
  "request": "${current.method} ${current.path}",
  "status": ${current.status},
  "isolateCpuMs": ${current.cpuMs},
  "wafAction": "${current.waf}",
  "cacheStatus": "${current.cache}",
  "tlsVersion": "TLSv1.3",
  "timestamp": "${current.timestamp}"
}`}</pre>
              )}
            </div>
          </KmoPanel>
        </div>
      </main>
    </div>
  );
}
