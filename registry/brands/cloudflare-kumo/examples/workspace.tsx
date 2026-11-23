import { Cloud, Globe, RotateCcw, Search, ShieldAlert, Zap } from "lucide-react";
import * as React from "react";
import { EdgeLoomMark, KmoBadge, KmoButton, KmoPanel, type KmoTone } from "../primitives";

type ConsoleTab = "workers" | "dns" | "waf";

interface EdgeEntry {
  id: string;
  tab: ConsoleTab;
  name: string;
  target: string;
  colo: string;
  proxied: boolean;
  latencyOrHits: string;
  verdict: string;
  tone: KmoTone;
  note: { zh: string; en: string };
}

const INITIAL_ENTRIES: EdgeEntry[] = [
  {
    id: "WRK-01",
    tab: "workers",
    name: "api.edgeloom.dev/v2/*",
    target: "graphql-kv-router",
    colo: "NRT · FRA",
    proxied: true,
    latencyOrHits: "1.2 ms",
    verdict: "ACTIVE",
    tone: "success",
    note: {
      zh: "绑定 KV 命名空间 EDGE_CATALOG，启用区域缓存优先策略。",
      en: "Bound to KV namespace EDGE_CATALOG with regional read-through cache.",
    },
  },
  {
    id: "WRK-02",
    tab: "workers",
    name: "auth.edgeloom.dev/oauth/*",
    target: "edge-auth-gate",
    colo: "GLOBAL",
    proxied: true,
    latencyOrHits: "0.8 ms",
    verdict: "ACTIVE",
    tone: "success",
    note: {
      zh: "校验 Ed25519 JWT 令牌并在边缘直接拦截过期会话。",
      en: "Verifies Ed25519 JWT tokens and rejects expired sessions at edge.",
    },
  },
  {
    id: "DNS-01",
    tab: "dns",
    name: "api.edgeloom.dev",
    target: "AAAA 2606:4700::6812:a1",
    colo: "AUTO TTL",
    proxied: true,
    latencyOrHits: "TTL 60s",
    verdict: "PROXIED",
    tone: "brand",
    note: {
      zh: "信号橙代理已开启，自动启用 HTTP/3 与边缘 TLS 终止。",
      en: "Signal-orange edge proxy active with HTTP/3 and edge TLS termination.",
    },
  },
  {
    id: "DNS-02",
    tab: "dns",
    name: "origin-db.edgeloom.dev",
    target: "CNAME east-pg.internal.net",
    colo: "300s TTL",
    proxied: false,
    latencyOrHits: "TTL 300s",
    verdict: "DNS ONLY",
    tone: "info",
    note: {
      zh: "仅解析模式，直连内网受控源站，不经过边缘 HTTP 代理层。",
      en: "DNS-only bypass routing directly to private VPC origin endpoint.",
    },
  },
  {
    id: "WAF-01",
    tab: "waf",
    name: "Block SQLi & Scanner Probes",
    target: '(http.request.uri contains "../")',
    colo: "PRIORITY 1",
    proxied: true,
    latencyOrHits: "8,420 hits",
    verdict: "BLOCK 403",
    tone: "danger",
    note: {
      zh: "在边缘节点直接阻断路径遍历与常见注入扫描流量。",
      en: "Drops path traversal and SQL injection probes at ingress PoPs.",
    },
  },
  {
    id: "WAF-02",
    tab: "waf",
    name: "Rate Limit Login Burst",
    target: "ip.src > 40 req / 10s",
    colo: "PRIORITY 2",
    proxied: true,
    latencyOrHits: "1,190 hits",
    verdict: "CHALLENGE",
    tone: "warning",
    note: {
      zh: "触发登录速率阈值时下发无感边缘挑战，保护源站认证服务。",
      en: "Issues managed edge challenge when login bursts exceed threshold.",
    },
  },
];

export default function KumoWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [entries, setEntries] = React.useState<EdgeEntry[]>(INITIAL_ENTRIES);
  const [tab, setTab] = React.useState<ConsoleTab>("workers");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("WRK-01");

  const visible = entries.filter((entry) => {
    const matchTab = entry.tab === tab;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      entry.name.toLowerCase().includes(q) ||
      entry.target.toLowerCase().includes(q) ||
      entry.id.toLowerCase().includes(q);
    return matchTab && matchQuery;
  });

  const activeEntry = entries.find((e) => e.id === selectedId) ?? visible[0] ?? entries[0];

  const toggleProxy = (id: string) => {
    setEntries((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextProxied = !item.proxied;
        return {
          ...item,
          proxied: nextProxied,
          verdict: item.tab === "dns" ? (nextProxied ? "PROXIED" : "DNS ONLY") : item.verdict,
          tone: item.tab === "dns" ? (nextProxied ? "brand" : "info") : item.tone,
        };
      })
    );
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
              {isZh ? "织云 Workers / DNS / WAF 边缘控制台" : "EdgeLoom Workers, DNS & WAF Console"}
            </h1>
          </div>
          <KmoBadge tone="brand" dot mono>
            zone: edgeloom.dev
          </KmoBadge>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        <KmoPanel bodyClassName="p-4">
          {/* Tabs + Search Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div
              style={{
                backgroundColor: "var(--kmo-recessed)",
                borderColor: "var(--kmo-hairline)",
                borderRadius: "var(--kmo-radius-sm)",
              }}
              className="inline-flex flex-wrap items-center gap-1 border p-1"
            >
              {(
                [
                  { id: "workers", zh: "Workers 路由", en: "Workers Routes", Icon: Zap },
                  { id: "dns", zh: "DNS 记录", en: "DNS Records", Icon: Globe },
                  { id: "waf", zh: "WAF 防护规则", en: "WAF Rules", Icon: ShieldAlert },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTab(t.id);
                    const first = entries.find((e) => e.tab === t.id);
                    if (first) setSelectedId(first.id);
                  }}
                  style={{
                    backgroundColor: tab === t.id ? "var(--kmo-surface)" : "transparent",
                    color: tab === t.id ? "var(--kmo-primary-ink)" : "var(--kmo-ink-secondary)",
                    borderRadius: "var(--kmo-radius-xs)",
                  }}
                  className="kmo-ctrl kmo-focus inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium"
                >
                  <t.Icon size={13} />
                  <span>{isZh ? t.zh : t.en}</span>
                </button>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--kmo-surface)",
                borderColor: "var(--kmo-line)",
                borderRadius: "var(--kmo-radius-sm)",
              }}
              className="kmo-focus flex h-8 w-full max-w-xs items-center gap-2 border px-3"
            >
              <Search size={13} className="shrink-0 text-[var(--kmo-ink-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "筛选路由、主机名或规则..." : "Filter routes, hostnames, rules..."
                }
                style={{ fontFamily: "var(--kmo-font-mono)" }}
                className="h-full w-full min-w-0 bg-transparent text-xs text-[var(--kmo-ink)] outline-none placeholder:text-[var(--kmo-ink-muted)]"
              />
            </div>
          </div>

          {/* Overflow-Safe Monospace Edge Table */}
          <div
            style={{
              borderColor: "var(--kmo-hairline)",
              borderRadius: "var(--kmo-radius-sm)",
            }}
            className="overflow-x-auto border"
          >
            <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--kmo-recessed)",
                    borderColor: "var(--kmo-hairline)",
                  }}
                  className="border-b font-mono text-[11px] font-semibold text-[var(--kmo-ink-muted)]"
                >
                  <th className="px-3.5 py-2.5 whitespace-nowrap">ID</th>
                  <th className="px-3.5 py-2.5 whitespace-nowrap">
                    {isZh ? "模式 / 主机名" : "PATTERN / HOST"}
                  </th>
                  <th className="px-3.5 py-2.5 whitespace-nowrap">
                    {isZh ? "目标脚本 / 表达式" : "TARGET / EXPR"}
                  </th>
                  <th className="px-3.5 py-2.5 whitespace-nowrap">{isZh ? "边缘代理" : "PROXY"}</th>
                  <th className="px-3.5 py-2.5 text-right whitespace-nowrap">
                    {isZh ? "遥测" : "METRIC"}
                  </th>
                  <th className="px-3.5 py-2.5 whitespace-nowrap">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {visible.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center">
                      <div className="space-y-2.5">
                        <p className="text-sm font-medium text-[var(--kmo-ink-secondary)]">
                          {isZh ? "没有匹配的边缘配置项" : "No matching edge entries found"}
                        </p>
                        <KmoButton variant="outline" size="sm" onClick={() => setQuery("")}>
                          <RotateCcw size={12} />
                          <span>{isZh ? "清除过滤词" : "Clear Filter"}</span>
                        </KmoButton>
                      </div>
                    </td>
                  </tr>
                ) : (
                  visible.map((row) => {
                    const selected = row.id === activeEntry.id;
                    return (
                      <tr
                        key={row.id}
                        onClick={() => setSelectedId(row.id)}
                        style={{
                          backgroundColor: selected
                            ? "var(--kmo-primary-soft)"
                            : "var(--kmo-surface)",
                          borderColor: "var(--kmo-hairline)",
                        }}
                        className="kmo-ctrl cursor-pointer border-b last:border-b-0"
                      >
                        <td
                          style={{ fontFamily: "var(--kmo-font-mono)" }}
                          className="kmo-tabular px-3.5 py-2.5 font-semibold whitespace-nowrap text-[var(--kmo-primary-ink)]"
                        >
                          {row.id}
                        </td>
                        <td
                          style={{ fontFamily: "var(--kmo-font-mono)" }}
                          className="px-3.5 py-2.5 font-medium whitespace-nowrap text-[var(--kmo-ink)]"
                        >
                          {row.name}
                        </td>
                        <td
                          style={{ fontFamily: "var(--kmo-font-mono)" }}
                          className="px-3.5 py-2.5 whitespace-nowrap text-[var(--kmo-ink-secondary)]"
                        >
                          {row.target}
                        </td>
                        <td
                          className="px-3.5 py-2.5 whitespace-nowrap"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleProxy(row.id);
                          }}
                        >
                          <button
                            type="button"
                            style={{
                              backgroundColor: row.proxied
                                ? "var(--kmo-primary-soft)"
                                : "var(--kmo-recessed)",
                              color: row.proxied
                                ? "var(--kmo-primary-ink)"
                                : "var(--kmo-ink-muted)",
                              borderColor: row.proxied
                                ? "var(--kmo-primary-border)"
                                : "var(--kmo-hairline)",
                              borderRadius: "var(--kmo-radius-xs)",
                            }}
                            className="kmo-ctrl kmo-focus inline-flex cursor-pointer items-center gap-1 border px-2 py-0.5 font-mono text-[11px] font-semibold"
                          >
                            <Cloud size={11} />
                            <span>{row.proxied ? "Proxied" : "Bypass"}</span>
                          </button>
                        </td>
                        <td
                          style={{ fontFamily: "var(--kmo-font-mono)" }}
                          className="kmo-tabular px-3.5 py-2.5 text-right whitespace-nowrap text-[var(--kmo-ink)]"
                        >
                          {row.latencyOrHits}
                        </td>
                        <td className="px-3.5 py-2.5 whitespace-nowrap">
                          <KmoBadge tone={row.tone} mono>
                            {row.verdict}
                          </KmoBadge>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Selected Rule Inspector Strip */}
          <div
            style={{
              backgroundColor: "var(--kmo-code)",
              borderColor: "var(--kmo-hairline)",
              borderRadius: "var(--kmo-radius-sm)",
            }}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 border px-3.5 py-3 text-xs"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ fontFamily: "var(--kmo-font-mono)" }}
                  className="font-semibold text-[var(--kmo-ink)]"
                >
                  {activeEntry.id} · {activeEntry.name}
                </span>
                <KmoBadge tone="neutral" mono>
                  {activeEntry.colo}
                </KmoBadge>
              </div>
              <p className="text-[var(--kmo-ink-secondary)]">
                {isZh ? activeEntry.note.zh : activeEntry.note.en}
              </p>
            </div>
            <KmoButton variant="outline" size="sm" onClick={() => toggleProxy(activeEntry.id)}>
              {activeEntry.proxied
                ? isZh
                  ? "切换为直连旁路"
                  : "Switch to Bypass"
                : isZh
                  ? "开启边缘代理"
                  : "Enable Edge Proxy"}
            </KmoButton>
          </div>
        </KmoPanel>
      </main>
    </div>
  );
}
