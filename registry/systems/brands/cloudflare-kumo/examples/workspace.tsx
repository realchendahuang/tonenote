import {
  Activity,
  ChevronRight,
  Cloud,
  Globe,
  HardDrive,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  EdgeLoomMark,
  KmoBadge,
  KmoButton,
  KmoKeyValue,
  KmoMeter,
  KmoPanel,
  type KmoTone,
} from "../primitives";

type ConsoleSection = "workers" | "dns" | "r2" | "waf";
type ZoneName = "edgeloom.dev" | "staging.edgeloom.dev";

interface EdgeResource {
  id: string;
  section: ConsoleSection;
  zone: ZoneName;
  name: string;
  target: string;
  meta: string;
  proxied: boolean;
  metric: string;
  verdict: string;
  tone: KmoTone;
  binding: string;
  note: { zh: string; en: string };
}

const INITIAL_RESOURCES: EdgeResource[] = [
  {
    id: "WRK-01",
    section: "workers",
    zone: "edgeloom.dev",
    name: "api.edgeloom.dev/v2/*",
    target: "graphql-kv-router",
    meta: "NRT · FRA · IAD",
    proxied: true,
    metric: "1.1 ms",
    verdict: "ACTIVE",
    tone: "success",
    binding: "KV: EDGE_CATALOG · D1: CORE_RO",
    note: {
      zh: "绑定 KV 命名空间 EDGE_CATALOG，启用分层区域缓存与自动故障转移。",
      en: "Bound to KV namespace EDGE_CATALOG with tiered regional cache and failover.",
    },
  },
  {
    id: "WRK-02",
    section: "workers",
    zone: "edgeloom.dev",
    name: "auth.edgeloom.dev/oauth/*",
    target: "edge-auth-gate",
    meta: "GLOBAL ANYCAST",
    proxied: true,
    metric: "0.7 ms",
    verdict: "ACTIVE",
    tone: "success",
    binding: "SECRET: JWKS_PUB · KV: SESSIONS",
    note: {
      zh: "在边缘节点直接校验 Ed25519 JWT 令牌并拦截过期或被吊销会话。",
      en: "Validates Ed25519 JWT signatures at ingress PoPs and blocks revoked sessions.",
    },
  },
  {
    id: "WRK-03",
    section: "workers",
    zone: "staging.edgeloom.dev",
    name: "preview.staging.edgeloom.dev/*",
    target: "canary-edge-ssr",
    meta: "SJC · FRA",
    proxied: true,
    metric: "1.6 ms",
    verdict: "CANARY",
    tone: "brand",
    binding: "R2: PREVIEW_ASSETS",
    note: {
      zh: "面向预发布分支的流式 SSR 边缘渲染路由，10% 灰度流量镜像。",
      en: "Streaming SSR worker route serving staging pull-request previews at 10% traffic.",
    },
  },
  {
    id: "DNS-01",
    section: "dns",
    zone: "edgeloom.dev",
    name: "api.edgeloom.dev",
    target: "AAAA 2606:4700::6812:a1",
    meta: "AUTO TTL",
    proxied: true,
    metric: "TTL 60s",
    verdict: "PROXIED",
    tone: "brand",
    binding: "HTTP/3 · TLS 1.3 Strict",
    note: {
      zh: "橙云边缘代理已开启，自动启用 HTTP/3、Anycast 路由与边缘 TLS 终止。",
      en: "Orange-cloud edge proxy enabled with HTTP/3, Anycast routing, and edge TLS.",
    },
  },
  {
    id: "DNS-02",
    section: "dns",
    zone: "edgeloom.dev",
    name: "origin-db.edgeloom.dev",
    target: "CNAME east-pg.internal.net",
    meta: "300s TTL",
    proxied: false,
    metric: "TTL 300s",
    verdict: "DNS ONLY",
    tone: "info",
    binding: "Direct VPC Endpoint",
    note: {
      zh: "仅解析模式，直连内网私有 VPC 源站，不经过边缘 HTTP 代理层。",
      en: "DNS-only mode resolving directly to private VPC origin without HTTP proxying.",
    },
  },
  {
    id: "R2-01",
    section: "r2",
    zone: "edgeloom.dev",
    name: "media-prod-assets",
    target: "cdn.edgeloom.dev",
    meta: "WNAM · EEUR",
    proxied: true,
    metric: "4.2 TB",
    verdict: "$0 EGRESS",
    tone: "info",
    binding: "S3 API · Public Cache Rules",
    note: {
      zh: "面向全球静态资产与构建产物的 R2 对象桶，启用零出站费边缘缓存。",
      en: "Global static media and release artifact R2 bucket with zero-egress edge caching.",
    },
  },
  {
    id: "R2-02",
    section: "r2",
    zone: "edgeloom.dev",
    name: "telemetry-parquet-lake",
    target: "internal.r2.edgeloom.dev",
    meta: "APAC · ENAM",
    proxied: false,
    metric: "1.8 TB",
    verdict: "PRIVATE",
    tone: "neutral",
    binding: "Logpush Batch Sink · 90d TTL",
    note: {
      zh: "接收边缘请求日志归档的私有 Parquet 存储桶，仅限内部服务令牌读取。",
      en: "Private Logpush Parquet archive bucket restricted to scoped service tokens.",
    },
  },
  {
    id: "WAF-01",
    section: "waf",
    zone: "edgeloom.dev",
    name: "Block SQLi & Traversal Probes",
    target: '(http.request.uri contains "../")',
    meta: "PRIORITY 1",
    proxied: true,
    metric: "8,420 hits",
    verdict: "BLOCK 403",
    tone: "danger",
    binding: "Managed OWASP Core Ruleset",
    note: {
      zh: "在边缘节点直接阻断路径遍历与常见注入扫描流量，避免穿透至源站。",
      en: "Drops path traversal and SQL injection probes at edge before origin dispatch.",
    },
  },
  {
    id: "WAF-02",
    section: "waf",
    zone: "edgeloom.dev",
    name: "Rate Limit Login Burst",
    target: "ip.src > 40 req / 10s",
    meta: "PRIORITY 2",
    proxied: true,
    metric: "1,190 hits",
    verdict: "CHALLENGE",
    tone: "warning",
    binding: "Turnstile Managed Challenge",
    note: {
      zh: "触发登录速率阈值时下发无感边缘挑战，保护源站身份验证接口。",
      en: "Issues managed edge challenge when login bursts exceed regional thresholds.",
    },
  },
];

export default function KumoWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [zone, setZone] = React.useState<ZoneName>("edgeloom.dev");
  const [section, setSection] = React.useState<ConsoleSection>("workers");
  const [resources, setResources] = React.useState<EdgeResource[]>(INITIAL_RESOURCES);
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("WRK-01");
  const [showQuickAdd, setShowQuickAdd] = React.useState(false);
  const [newPattern, setNewPattern] = React.useState("webhooks.edgeloom.dev/*");
  const [newTarget, setNewTarget] = React.useState("stripe-webhook-worker");

  const visible = resources.filter((item) => {
    const matchSection = item.section === section;
    const matchZone = zone === "edgeloom.dev" ? true : item.zone === zone;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.target.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q);
    return matchSection && matchZone && matchQuery;
  });

  const activeResource = resources.find((r) => r.id === selectedId) ?? visible[0] ?? resources[0];

  const toggleProxy = (id: string) => {
    setResources((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextProxied = !item.proxied;
        return {
          ...item,
          proxied: nextProxied,
          verdict: item.section === "dns" ? (nextProxied ? "PROXIED" : "DNS ONLY") : item.verdict,
          tone: item.section === "dns" ? (nextProxied ? "brand" : "info") : item.tone,
        };
      })
    );
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPattern.trim() || !newTarget.trim()) return;
    const prefix =
      section === "workers" ? "WRK" : section === "dns" ? "DNS" : section === "r2" ? "R2" : "WAF";
    const id = `${prefix}-0${resources.filter((r) => r.section === section).length + 1}`;
    const created: EdgeResource = {
      id,
      section,
      zone,
      name: newPattern.trim(),
      target: newTarget.trim(),
      meta: "GLOBAL",
      proxied: true,
      metric: section === "r2" ? "0.1 GB" : "0.9 ms",
      verdict: section === "dns" ? "PROXIED" : "ACTIVE",
      tone: section === "dns" ? "brand" : "success",
      binding: "Auto-provisioned via Dashboard",
      note: {
        zh: "刚创建的边缘配置项，已下发至全球 Anycast 路由表。",
        en: "Newly provisioned edge resource synced across global Anycast tables.",
      },
    };
    setResources((prev) => [created, ...prev]);
    setSelectedId(id);
    setShowQuickAdd(false);
    setNewPattern("");
    setNewTarget("");
  };

  const navItems: ReadonlyArray<{
    id: ConsoleSection;
    zh: string;
    en: string;
    Icon: typeof Zap;
    count: number;
  }> = [
    {
      id: "workers",
      zh: "Workers 路由",
      en: "Workers & Pages",
      Icon: Zap,
      count: resources.filter((r) => r.section === "workers").length,
    },
    {
      id: "dns",
      zh: "DNS 解析记录",
      en: "DNS Records",
      Icon: Globe,
      count: resources.filter((r) => r.section === "dns").length,
    },
    {
      id: "r2",
      zh: "R2 对象存储",
      en: "R2 Storage",
      Icon: HardDrive,
      count: resources.filter((r) => r.section === "r2").length,
    },
    {
      id: "waf",
      zh: "WAF 防护规则",
      en: "Security · WAF",
      Icon: ShieldAlert,
      count: resources.filter((r) => r.section === "waf").length,
    },
  ];

  const activeNavMeta = navItems.find((n) => n.id === section) ?? navItems[0];

  return (
    <div
      style={{
        backgroundColor: "var(--kmo-bg)",
        color: "var(--kmo-ink)",
        fontFamily: "var(--kmo-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Cloudflare-Style Dashboard Utility Chrome */}
      <header
        style={{
          backgroundColor: "var(--kmo-surface)",
          borderColor: "var(--kmo-hairline)",
        }}
        className="border-b px-4 py-2.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5 text-xs">
            <EdgeLoomMark className="h-6 w-6" />
            <span
              style={{ fontFamily: "var(--kmo-font-display)" }}
              className="font-bold text-[var(--kmo-ink)]"
            >
              EdgeLoom
            </span>
            <ChevronRight size={13} className="text-[var(--kmo-ink-muted)]" />
            <div className="inline-flex items-center gap-1">
              {(["edgeloom.dev", "staging.edgeloom.dev"] as const).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setZone(z)}
                  style={{
                    backgroundColor: zone === z ? "var(--kmo-primary-soft)" : "transparent",
                    color: zone === z ? "var(--kmo-primary-ink)" : "var(--kmo-ink-muted)",
                    borderColor: zone === z ? "var(--kmo-primary-border)" : "transparent",
                    borderRadius: "var(--kmo-radius-xs)",
                    fontFamily: "var(--kmo-font-mono)",
                  }}
                  className="kmo-ctrl kmo-focus cursor-pointer border px-2 py-0.5 text-xs font-semibold"
                >
                  {z}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <KmoBadge tone="success" dot mono>
              SSL: FULL STRICT
            </KmoBadge>
            <KmoBadge tone="neutral" mono>
              ENTERPRISE
            </KmoBadge>
          </div>
        </div>
      </header>

      {/* Dashboard Shell: Left Navigation Rail + Main Control Plane */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Left Navigation Sidebar Rail */}
        <aside
          style={{
            backgroundColor: "var(--kmo-surface)",
            borderColor: "var(--kmo-hairline)",
          }}
          className="border-b p-3 lg:col-span-3 lg:min-h-[620px] lg:border-r lg:border-b-0 lg:p-4"
        >
          <nav aria-label="Zone Navigation" className="space-y-1">
            <div
              style={{ fontFamily: "var(--kmo-font-mono)" }}
              className="hidden px-2.5 pb-1.5 text-[10px] font-semibold tracking-[0.1em] text-[var(--kmo-ink-muted)] uppercase lg:block"
            >
              {isZh ? "边缘资源平面" : "EDGE CONTROL PLANE"}
            </div>
            <div className="flex flex-wrap gap-1.5 lg:flex-col">
              {navItems.map((item) => {
                const selected = item.id === section;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSection(item.id);
                      const first = resources.find((r) => r.section === item.id);
                      if (first) setSelectedId(first.id);
                    }}
                    style={{
                      backgroundColor: selected ? "var(--kmo-primary-soft)" : "transparent",
                      color: selected ? "var(--kmo-primary-ink)" : "var(--kmo-ink-secondary)",
                      borderColor: selected ? "var(--kmo-primary-border)" : "transparent",
                      borderRadius: "var(--kmo-radius-sm)",
                    }}
                    className="kmo-ctrl kmo-focus flex cursor-pointer items-center justify-between gap-2 border px-2.5 py-2 text-xs font-medium lg:w-full"
                  >
                    <span className="inline-flex items-center gap-2">
                      <item.Icon size={14} />
                      <span>{isZh ? item.zh : item.en}</span>
                    </span>
                    <span
                      style={{
                        backgroundColor: selected ? "var(--kmo-surface)" : "var(--kmo-recessed)",
                        fontFamily: "var(--kmo-font-mono)",
                        borderRadius: "var(--kmo-radius-xs)",
                      }}
                      className="kmo-tabular px-1.5 py-0.5 text-[11px]"
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Zone Quota Summary in Left Rail */}
          <div
            style={{ borderColor: "var(--kmo-hairline)" }}
            className="mt-6 hidden space-y-3 border-t pt-4 lg:block"
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--kmo-ink)]">
              <Activity size={13} style={{ color: "var(--kmo-primary-ink)" }} />
              <span>{isZh ? "区域实时配额" : "Zone Usage (24h)"}</span>
            </div>
            <KmoMeter
              label={isZh ? "Workers 请求" : "Workers Requests"}
              valueText="14.2M / 20M"
              percent={71}
              tone="brand"
            />
            <KmoMeter
              label={isZh ? "R2 存储占用" : "R2 Storage"}
              valueText="6.0 / 10 TB"
              percent={60}
              tone="info"
            />
          </div>
        </aside>

        {/* Main Resource Table & Inspector */}
        <main className="min-w-0 space-y-4 p-4 sm:p-6 lg:col-span-9">
          {/* Page Header + Breadcrumb */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--kmo-font-mono)" }}
                className="text-[11px] text-[var(--kmo-ink-muted)]"
              >
                {zone} / {activeNavMeta.en.toLowerCase()}
              </div>
              <h1
                style={{ fontFamily: "var(--kmo-font-display)" }}
                className="mt-0.5 text-lg font-bold tracking-[-0.02em] text-[var(--kmo-ink)] sm:text-xl"
              >
                {isZh ? activeNavMeta.zh : activeNavMeta.en}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--kmo-surface)",
                  borderColor: "var(--kmo-line)",
                  borderRadius: "var(--kmo-radius-sm)",
                }}
                className="kmo-focus flex h-8 w-52 items-center gap-2 border px-2.5"
              >
                <Search size={13} className="shrink-0 text-[var(--kmo-ink-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "筛选路由或主机名..." : "Filter routes or hosts..."}
                  style={{ fontFamily: "var(--kmo-font-mono)" }}
                  className="h-full w-full min-w-0 bg-transparent text-xs text-[var(--kmo-ink)] outline-none placeholder:text-[var(--kmo-ink-muted)]"
                />
              </div>
              <KmoButton variant="primary" size="sm" onClick={() => setShowQuickAdd((v) => !v)}>
                <Plus size={13} />
                <span>{isZh ? "新建配置" : "Add Entry"}</span>
              </KmoButton>
            </div>
          </div>

          {/* Optional Quick Inline Add Drawer */}
          {showQuickAdd ? (
            <KmoPanel
              tier="recessed"
              bodyClassName="p-4"
              header={isZh ? `向 ${zone} 添加边缘规则` : `Add edge entry to ${zone}`}
            >
              <form
                onSubmit={handleQuickAdd}
                className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end"
              >
                <div className="space-y-1 sm:col-span-5">
                  <label
                    htmlFor="kmo-new-pattern"
                    className="block text-xs font-medium text-[var(--kmo-ink)]"
                  >
                    {isZh ? "模式 / 主机名 / 桶名" : "Pattern / Host / Bucket"}
                  </label>
                  <input
                    id="kmo-new-pattern"
                    type="text"
                    value={newPattern}
                    onChange={(e) => setNewPattern(e.target.value)}
                    style={{
                      backgroundColor: "var(--kmo-surface)",
                      borderColor: "var(--kmo-line)",
                      borderRadius: "var(--kmo-radius-sm)",
                      fontFamily: "var(--kmo-font-mono)",
                    }}
                    className="kmo-focus h-8 w-full border px-2.5 text-xs text-[var(--kmo-ink)]"
                  />
                </div>
                <div className="space-y-1 sm:col-span-5">
                  <label
                    htmlFor="kmo-new-target"
                    className="block text-xs font-medium text-[var(--kmo-ink)]"
                  >
                    {isZh ? "目标 Worker / 记录值" : "Target Worker / Value"}
                  </label>
                  <input
                    id="kmo-new-target"
                    type="text"
                    value={newTarget}
                    onChange={(e) => setNewTarget(e.target.value)}
                    style={{
                      backgroundColor: "var(--kmo-surface)",
                      borderColor: "var(--kmo-line)",
                      borderRadius: "var(--kmo-radius-sm)",
                      fontFamily: "var(--kmo-font-mono)",
                    }}
                    className="kmo-focus h-8 w-full border px-2.5 text-xs text-[var(--kmo-ink)]"
                  />
                </div>
                <div className="flex items-center gap-2 sm:col-span-2">
                  <KmoButton type="submit" variant="primary" size="sm" className="w-full">
                    {isZh ? "保存" : "Save"}
                  </KmoButton>
                </div>
              </form>
            </KmoPanel>
          ) : null}

          {/* Overflow-Safe Monospace Edge Table */}
          <KmoPanel bodyClassName="p-0">
            <div className="overflow-x-auto">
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
                      {isZh ? "路由 / 主机名" : "PATTERN / HOST"}
                    </th>
                    <th className="px-3.5 py-2.5 whitespace-nowrap">
                      {isZh ? "目标脚本 / 表达式" : "TARGET / EXPR"}
                    </th>
                    <th className="px-3.5 py-2.5 whitespace-nowrap">
                      {isZh ? "橙云代理" : "PROXY"}
                    </th>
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
                            {isZh
                              ? `当前区域 ${zone} 下暂无匹配配置项`
                              : `No matching entries under ${zone}`}
                          </p>
                          <KmoButton
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setQuery("");
                              setZone("edgeloom.dev");
                            }}
                          >
                            <RotateCcw size={12} />
                            <span>{isZh ? "显示全部条目" : "Show All Entries"}</span>
                          </KmoButton>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    visible.map((row) => {
                      const selected = row.id === activeResource.id;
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
                            className="kmo-tabular px-3.5 py-3 font-semibold whitespace-nowrap text-[var(--kmo-primary-ink)]"
                          >
                            {row.id}
                          </td>
                          <td
                            style={{ fontFamily: "var(--kmo-font-mono)" }}
                            className="px-3.5 py-3 font-medium whitespace-nowrap text-[var(--kmo-ink)]"
                          >
                            {row.name}
                          </td>
                          <td
                            style={{ fontFamily: "var(--kmo-font-mono)" }}
                            className="px-3.5 py-3 whitespace-nowrap text-[var(--kmo-ink-secondary)]"
                          >
                            {row.target}
                          </td>
                          <td
                            className="px-3.5 py-3 whitespace-nowrap"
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
                              <Cloud
                                size={11}
                                style={{
                                  color: row.proxied ? "var(--kmo-signal)" : "var(--kmo-ink-muted)",
                                }}
                              />
                              <span>{row.proxied ? "Proxied" : "DNS Only"}</span>
                            </button>
                          </td>
                          <td
                            style={{ fontFamily: "var(--kmo-font-mono)" }}
                            className="kmo-tabular px-3.5 py-3 text-right whitespace-nowrap text-[var(--kmo-ink)]"
                          >
                            {row.metric}
                          </td>
                          <td className="px-3.5 py-3 whitespace-nowrap">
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
          </KmoPanel>

          {/* Selected Resource Inspector Drawer */}
          <KmoPanel
            tier="elevated"
            header={
              <span style={{ fontFamily: "var(--kmo-font-mono)" }} className="text-xs sm:text-sm">
                {activeResource.id} · {activeResource.name}
              </span>
            }
            extra={
              <KmoButton variant="outline" size="sm" onClick={() => toggleProxy(activeResource.id)}>
                {activeResource.proxied
                  ? isZh
                    ? "切换为直连旁路"
                    : "Switch to DNS Only"
                  : isZh
                    ? "开启橙云代理"
                    : "Enable Edge Proxy"}
              </KmoButton>
            }
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              <div className="space-y-2 md:col-span-7">
                <p className="text-xs leading-relaxed text-[var(--kmo-ink-secondary)] sm:text-sm">
                  {isZh ? activeResource.note.zh : activeResource.note.en}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <KmoBadge tone="neutral" mono>
                    {activeResource.meta}
                  </KmoBadge>
                  <KmoBadge tone={activeResource.tone} mono>
                    {activeResource.verdict}
                  </KmoBadge>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "var(--kmo-code)",
                  borderColor: "var(--kmo-hairline)",
                  borderRadius: "var(--kmo-radius-sm)",
                }}
                className="border px-3 py-1 md:col-span-5"
              >
                <KmoKeyValue label="Zone" value={activeResource.zone} />
                <KmoKeyValue label="Bindings" value={activeResource.binding} />
                <KmoKeyValue
                  label="Edge Proxy"
                  value={activeResource.proxied ? "Orange Cloud" : "Bypass"}
                />
              </div>
            </div>
          </KmoPanel>
        </main>
      </div>
    </div>
  );
}
