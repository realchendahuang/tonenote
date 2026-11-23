import { Play, Radio, Terminal } from "lucide-react";
import * as React from "react";
import { EdgeLoomMark, KmoBadge, KmoButton, KmoPanel, type KmoTone } from "../primitives";

interface TraceEvent {
  rayId: string;
  colo: string;
  method: "GET" | "POST";
  path: string;
  status: number;
  cpuMs: string;
  waf: string;
  tone: KmoTone;
  cache: string;
  timestamp: string;
}

const INITIAL_TRACES: TraceEvent[] = [
  {
    rayId: "8f2a9c1b-NRT",
    colo: "NRT",
    method: "GET",
    path: "/v2/catalog/edge-nodes",
    status: 200,
    cpuMs: "0.94 ms",
    waf: "PASS",
    tone: "success",
    cache: "HIT",
    timestamp: "11:28:04.112Z",
  },
  {
    rayId: "8f2a9c4e-FRA",
    colo: "FRA",
    method: "POST",
    path: "/v2/oauth/token/introspect",
    status: 200,
    cpuMs: "1.42 ms",
    waf: "PASS",
    tone: "brand",
    cache: "DYNAMIC",
    timestamp: "11:28:05.840Z",
  },
  {
    rayId: "8f2a9c8a-SJC",
    colo: "SJC",
    method: "GET",
    path: "/admin/../../etc/passwd",
    status: 403,
    cpuMs: "0.31 ms",
    waf: "WAF-BLOCK",
    tone: "danger",
    cache: "BYPASS",
    timestamp: "11:28:06.219Z",
  },
  {
    rayId: "8f2a9d02-IAD",
    colo: "IAD",
    method: "POST",
    path: "/login/verify",
    status: 429,
    cpuMs: "0.56 ms",
    waf: "CHALLENGE",
    tone: "warning",
    cache: "DYNAMIC",
    timestamp: "11:28:07.004Z",
  },
];

export default function KumoContentExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [traces, setTraces] = React.useState<TraceEvent[]>(INITIAL_TRACES);
  const [filterMode, setFilterMode] = React.useState<"all" | "2xx" | "blocked">("all");
  const [selectedRay, setSelectedRay] = React.useState<string>(INITIAL_TRACES[0].rayId);
  const [simPath, setSimPath] = React.useState("/v2/workers/health");

  const visible = traces.filter((t) => {
    if (filterMode === "2xx") return t.status >= 200 && t.status < 300;
    if (filterMode === "blocked") return t.status >= 400;
    return true;
  });

  const current = traces.find((t) => t.rayId === selectedRay) ?? visible[0] ?? traces[0];

  const simulateRequest = () => {
    const cleanPath = simPath.trim() || "/v2/workers/health";
    const blocked = cleanPath.includes("..") || cleanPath.includes("admin");
    const nextRay = `8f2a9e${traces.length + 10}-NRT`;
    const nextEvent: TraceEvent = {
      rayId: nextRay,
      colo: "NRT",
      method: "GET",
      path: cleanPath,
      status: blocked ? 403 : 200,
      cpuMs: blocked ? "0.28 ms" : "0.87 ms",
      waf: blocked ? "WAF-BLOCK" : "PASS",
      tone: blocked ? "danger" : "success",
      cache: blocked ? "BYPASS" : "HIT",
      timestamp: "11:28:12.408Z",
    };
    setTraces((prev) => [nextEvent, ...prev]);
    setSelectedRay(nextRay);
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
      <header
        style={{
          backgroundColor: "var(--kmo-surface)",
          borderColor: "var(--kmo-hairline)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <EdgeLoomMark className="h-6 w-6" />
            <h1 className="text-sm font-bold sm:text-base">
              {isZh ? "Edge Tail 实时请求追踪与路由沙箱" : "Workers Edge Tail & Trace Inspector"}
            </h1>
          </div>
          <KmoBadge tone="brand" dot pulse mono>
            LIVE TAIL · WSS
          </KmoBadge>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* Interactive Edge Route Dry-Run Simulator Bar */}
        <KmoPanel bodyClassName="p-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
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
                className="shrink-0 text-xs text-[var(--kmo-ink-muted)]"
              >
                GET https://api.edgeloom.dev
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
            <KmoButton variant="primary" size="md" onClick={simulateRequest}>
              <Play size={13} />
              <span>{isZh ? "模拟边缘请求" : "Trace Request"}</span>
            </KmoButton>
          </div>
        </KmoPanel>

        {/* Split-Pane Live Tail Stream + JSON Payload Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <KmoPanel
            className="lg:col-span-7"
            header={
              <span className="inline-flex items-center gap-2">
                <Radio size={15} style={{ color: "var(--kmo-primary-ink)" }} />
                <span>{isZh ? "实时边缘追踪流" : "Live Edge Trace Stream"}</span>
              </span>
            }
            extra={
              <div className="flex items-center gap-1">
                {(["all", "2xx", "blocked"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilterMode(f)}
                    style={{
                      backgroundColor:
                        filterMode === f ? "var(--kmo-primary-soft)" : "var(--kmo-recessed)",
                      color:
                        filterMode === f ? "var(--kmo-primary-ink)" : "var(--kmo-ink-secondary)",
                      borderRadius: "var(--kmo-radius-xs)",
                      fontFamily: "var(--kmo-font-mono)",
                    }}
                    className="kmo-ctrl kmo-focus cursor-pointer px-2 py-0.5 text-xs font-medium"
                  >
                    {f}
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
                      <span className="kmo-tabular">{ev.cpuMs}</span>
                      <KmoBadge tone="neutral" mono>
                        {ev.waf}
                      </KmoBadge>
                    </div>
                  </button>
                );
              })}
            </div>
          </KmoPanel>

          <KmoPanel
            tier="elevated"
            className="lg:col-span-5"
            header={
              <span style={{ fontFamily: "var(--kmo-font-mono)" }} className="text-xs sm:text-sm">
                Ray · {current.rayId}
              </span>
            }
            extra={
              <KmoBadge tone={current.tone} mono>
                {current.status} · {current.cache}
              </KmoBadge>
            }
          >
            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {[
                  { k: isZh ? "边缘节点 (Colo)" : "Edge PoP", v: current.colo },
                  { k: isZh ? "隔离体 CPU 耗时" : "Isolate CPU", v: current.cpuMs },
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
  "colo": "${current.colo}",
  "request": "${current.method} ${current.path}",
  "status": ${current.status},
  "isolateCpu": "${current.cpuMs}",
  "wafAction": "${current.waf}",
  "tlsVersion": "TLSv1.3",
  "timestamp": "${current.timestamp}"
}`}</pre>
            </div>
          </KmoPanel>
        </div>
      </main>
    </div>
  );
}
