import {
  ArrowRight,
  Check,
  Copy,
  Cpu,
  Database,
  Globe,
  HardDrive,
  Play,
  Shield,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  EdgeLoomMark,
  KmoBadge,
  KmoButton,
  KmoKeyValue,
  KmoMeter,
  type KmoTone,
} from "../primitives";

type ProductTab = "workers" | "r2" | "waf" | "ai";
type RegionKey = "global" | "nrt" | "fra" | "iad" | "sin";

interface ProductDemo {
  id: ProductTab;
  name: string;
  badge: string;
  tone: KmoTone;
  file: string;
  endpoint: string;
  code: string;
  responseStatus: string;
  responseLatency: string;
  responseHeaders: Array<{ k: string; v: string }>;
}

const PRODUCT_DEMOS: Record<ProductTab, ProductDemo> = {
  workers: {
    id: "workers",
    name: "Workers",
    badge: "V8 Isolates",
    tone: "brand",
    file: "src/index.ts",
    endpoint: "GET https://api.edgeloom.dev/v2/pricing",
    code: `export default {
  async fetch(req: Request, env: Env) {
    const region = req.cf?.colo ?? "NRT";
    const cached = await env.EDGE_KV.get(\`catalog:\${region}\`);
    return new Response(cached ?? "{}", {
      headers: { "x-edge-colo": region, "x-cache": "HIT" }
    });
  }
};`,
    responseStatus: "200 OK",
    responseLatency: "0.84 ms",
    responseHeaders: [
      { k: "x-edge-colo", v: "NRT" },
      { k: "x-cache", v: "HIT (Tiered KV)" },
      { k: "alt-svc", v: 'h3=":443"; ma=86400' },
    ],
  },
  r2: {
    id: "r2",
    name: "R2 Storage",
    badge: "$0 Egress",
    tone: "info",
    file: "src/assets.ts",
    endpoint: "GET https://cdn.edgeloom.dev/releases/v4.tar.gz",
    code: `export async function onRequestGet({ env, params }) {
  const object = await env.RELEASE_BUCKET.get(params.key);
  if (!object) return new Response("Not Found", { status: 404 });
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  return new Response(object.body, { headers });
}`,
    responseStatus: "200 OK",
    responseLatency: "1.92 ms",
    responseHeaders: [
      { k: "x-r2-bucket", v: "release-artifacts-prod" },
      { k: "x-egress-cost", v: "$0.00 / GB" },
      { k: "etag", v: '"94c8f2e18a7b"' },
    ],
  },
  waf: {
    id: "waf",
    name: "WAF Rules",
    badge: "OWASP + Bot",
    tone: "danger",
    file: "rules/edge-shield.expr",
    endpoint: "GET https://api.edgeloom.dev/admin/../../.env",
    code: `(
  http.request.uri.path contains ".." or
  http.request.uri.path contains ".env"
) and not ip.src in $corp_egress_cidrs
=> action: block (403) · log_ray_id: true`,
    responseStatus: "403 BLOCKED",
    responseLatency: "0.26 ms",
    responseHeaders: [
      { k: "x-waf-action", v: "MANAGED_BLOCK" },
      { k: "x-waf-rule", v: "rule_sqli_traversal_01" },
      { k: "x-origin-reached", v: "false" },
    ],
  },
  ai: {
    id: "ai",
    name: "Workers AI",
    badge: "Edge GPU",
    tone: "ai",
    file: "src/embed.ts",
    endpoint: "POST https://ai.edgeloom.dev/v1/embeddings",
    code: `const result = await env.AI.run("@cf/baai/bge-m3", {
  text: ["Low-latency semantic search at the edge"]
});
await env.VECTOR_INDEX.upsert([
  { id: "doc-412", values: result.data[0] }
]);`,
    responseStatus: "200 OK",
    responseLatency: "18.4 ms",
    responseHeaders: [
      { k: "x-ai-gateway", v: "semantic-cache-hit" },
      { k: "x-gpu-colo", v: "SJC-GPU-04" },
      { k: "x-vector-dims", v: "1024" },
    ],
  },
};

interface RegionNode {
  key: RegionKey;
  code: string;
  label: { zh: string; en: string };
  pops: string;
  throughput: string;
  coldStart: string;
  cacheHit: string;
  mitigated: string;
  cx: number;
  cy: number;
}

const REGIONS: RegionNode[] = [
  {
    key: "global",
    code: "ANYCAST",
    label: { zh: "全球 330 节点", en: "Global 330 PoPs" },
    pops: "330 PoPs",
    throughput: "2.48M req/s",
    coldStart: "0.9 ms",
    cacheHit: "97.4%",
    mitigated: "19.2K / hr",
    cx: 215,
    cy: 76,
  },
  {
    key: "iad",
    code: "IAD",
    label: { zh: "北美 · 阿什本", en: "US · Ashburn" },
    pops: "112 PoPs",
    throughput: "840K req/s",
    coldStart: "1.1 ms",
    cacheHit: "97.8%",
    mitigated: "5,410 / hr",
    cx: 120,
    cy: 74,
  },
  {
    key: "fra",
    code: "FRA",
    label: { zh: "欧洲 · 法兰克福", en: "EU · Frankfurt" },
    pops: "98 PoPs",
    throughput: "712K req/s",
    coldStart: "1.0 ms",
    cacheHit: "96.5%",
    mitigated: "7,280 / hr",
    cx: 215,
    cy: 64,
  },
  {
    key: "sin",
    code: "SIN",
    label: { zh: "东南亚 · 新加坡", en: "APAC · Singapore" },
    pops: "52 PoPs",
    throughput: "394K req/s",
    coldStart: "0.8 ms",
    cacheHit: "97.1%",
    mitigated: "2,940 / hr",
    cx: 306,
    cy: 112,
  },
  {
    key: "nrt",
    code: "NRT",
    label: { zh: "亚太 · 东京", en: "APAC · Tokyo" },
    pops: "68 PoPs",
    throughput: "534K req/s",
    coldStart: "0.7 ms",
    cacheHit: "98.3%",
    mitigated: "3,570 / hr",
    cx: 356,
    cy: 76,
  },
];

export default function KumoLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState<"workers" | "r2" | "d1" | "security" | "docs">(
    "workers"
  );
  const [productTab, setProductTab] = React.useState<ProductTab>("workers");
  const [regionKey, setRegionKey] = React.useState<RegionKey>("global");
  const [cliCopied, setCliCopied] = React.useState(false);
  const [runningEdge, setRunningEdge] = React.useState(false);
  const [runCount, setRunCount] = React.useState(1);

  const demo = PRODUCT_DEMOS[productTab];
  const activeRegion = REGIONS.find((r) => r.key === regionKey) ?? REGIONS[0];

  const handleCopyCli = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText("npm create edgeloom@latest my-worker").catch(() => {});
    }
    setCliCopied(true);
    window.setTimeout(() => setCliCopied(false), 1500);
  };

  const handleRunSandbox = () => {
    setRunningEdge(true);
    window.setTimeout(() => {
      setRunningEdge(false);
      setRunCount((c) => c + 1);
    }, 340);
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
      {/* Top 3px Cloudflare Signal Orange Line */}
      <div style={{ backgroundColor: "var(--kmo-signal)" }} className="h-[3px] w-full" />

      {/* Full-Width Developer Platform Navigation Header */}
      <header
        style={{
          backgroundColor: "var(--kmo-surface)",
          borderColor: "var(--kmo-hairline)",
        }}
        className="sticky top-0 z-20 border-b"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex items-center gap-2.5">
              <EdgeLoomMark className="h-7 w-7" />
              <span
                style={{ fontFamily: "var(--kmo-font-display)" }}
                className="text-base font-bold tracking-[-0.02em] text-[var(--kmo-ink)]"
              >
                EdgeLoom
              </span>
              <KmoBadge tone="brand" mono>
                KUMO
              </KmoBadge>
            </div>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {(
                [
                  { id: "workers", zh: "Workers", en: "Workers" },
                  { id: "r2", zh: "R2 存储", en: "R2 Storage" },
                  { id: "d1", zh: "D1 与 KV", en: "D1 & KV" },
                  { id: "security", zh: "零信任 WAF", en: "Zero Trust" },
                  { id: "docs", zh: "开发者文档", en: "Docs" },
                ] as const
              ).map((item) => {
                const selected = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveNav(item.id);
                      if (item.id === "workers") setProductTab("workers");
                      if (item.id === "r2") setProductTab("r2");
                      if (item.id === "security") setProductTab("waf");
                    }}
                    style={{
                      backgroundColor: selected ? "var(--kmo-recessed)" : "transparent",
                      color: selected ? "var(--kmo-ink)" : "var(--kmo-ink-secondary)",
                      borderRadius: "var(--kmo-radius-xs)",
                    }}
                    className="kmo-ctrl kmo-focus cursor-pointer px-2.5 py-1.5 text-xs font-medium whitespace-nowrap hover:text-[var(--kmo-ink)]"
                  >
                    {isZh ? item.zh : item.en}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <span
              style={{
                backgroundColor: "var(--kmo-recessed)",
                borderColor: "var(--kmo-hairline)",
                borderRadius: "var(--kmo-radius-sm)",
                fontFamily: "var(--kmo-font-mono)",
              }}
              className="hidden items-center gap-2 border px-2.5 py-1 text-[11px] text-[var(--kmo-ink-muted)] sm:inline-flex"
            >
              <span>Search docs...</span>
              <kbd
                style={{
                  backgroundColor: "var(--kmo-surface)",
                  borderColor: "var(--kmo-line)",
                  borderRadius: "var(--kmo-radius-xs)",
                }}
                className="border px-1 py-0.5 text-[10px]"
              >
                ⌘K
              </kbd>
            </span>
            <KmoButton variant="outline" size="sm">
              {isZh ? "控制台" : "Dashboard"}
            </KmoButton>
            <KmoButton variant="primary" size="sm" onClick={handleRunSandbox}>
              <Zap size={13} />
              <span>{isZh ? "免费部署" : "Deploy Free"}</span>
            </KmoButton>
          </div>
        </div>
      </header>

      {/* Architectural 1px-Grid Hero Section with Live Edge Sandbox */}
      <section
        style={{ borderColor: "var(--kmo-hairline)" }}
        className="kmo-grid-backdrop relative border-b"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-14">
          {/* Left Editorial Grotesk Hero Column */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <KmoBadge tone="brand" dot pulse mono>
                ANYCAST · 330+ CITIES
              </KmoBadge>
              <span
                style={{ fontFamily: "var(--kmo-font-mono)" }}
                className="text-xs text-[var(--kmo-ink-muted)]"
              >
                {isZh ? "HTTP/3 · QUIC · 0ms 冷启动" : "HTTP/3 · QUIC · 0ms Cold Starts"}
              </span>
            </div>

            <h1
              style={{ fontFamily: "var(--kmo-font-display)" }}
              className="text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-[var(--kmo-ink)] sm:text-4xl lg:text-[44px]"
            >
              {isZh
                ? "在距用户最近的网络边缘构建、存储与防护。"
                : "Build, store, and secure at the edge of the network."}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[var(--kmo-ink-secondary)] sm:text-base">
              {isZh
                ? "一次推送即可将 TypeScript Workers、零出站费 R2 对象存储、D1 SQL 与托管 WAF 规则同步至全球 330 座城市，无需运维区域集群。"
                : "Deploy TypeScript Workers, zero-egress R2 object storage, D1 SQL, and managed WAF expressions across 330 cities in a single push—with zero region orchestration."}
            </p>

            {/* Copyable Wrangler CLI Command Bar + Primary CTA */}
            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleCopyCli}
                style={{
                  backgroundColor: "var(--kmo-surface)",
                  borderColor: "var(--kmo-line)",
                  borderRadius: "var(--kmo-radius-sm)",
                  fontFamily: "var(--kmo-font-mono)",
                }}
                className="kmo-ctrl kmo-focus inline-flex h-10 cursor-pointer items-center justify-between gap-3 border px-3.5 text-xs text-[var(--kmo-ink)]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Terminal
                    size={13}
                    style={{ color: "var(--kmo-primary-ink)" }}
                    className="shrink-0"
                  />
                  <span className="truncate">npm create edgeloom@latest</span>
                </span>
                <span
                  style={{
                    color: cliCopied ? "var(--kmo-success-ink)" : "var(--kmo-ink-muted)",
                  }}
                  className="inline-flex shrink-0 items-center gap-1 text-[11px]"
                >
                  {cliCopied ? <Check size={12} /> : <Copy size={12} />}
                  <span>{cliCopied ? (isZh ? "已复制" : "Copied") : ""}</span>
                </span>
              </button>

              <KmoButton variant="primary" size="lg" onClick={handleRunSandbox}>
                <span>{isZh ? "立即试运行" : "Start Building"}</span>
                <ArrowRight size={15} />
              </KmoButton>
            </div>

            {/* Proof Metrics Strip */}
            <div
              style={{ borderColor: "var(--kmo-hairline)" }}
              className="grid grid-cols-3 gap-4 border-t pt-5"
            >
              {[
                {
                  val: "330+",
                  label: isZh ? "全球边缘节点城市" : "Global Edge Cities",
                },
                {
                  val: "<1 ms",
                  label: isZh ? "V8 隔离体启动延迟" : "Isolate Startup",
                },
                {
                  val: "$0.00",
                  label: isZh ? "R2 跨区出站流量费" : "R2 Egress Bandwidth",
                },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    style={{ fontFamily: "var(--kmo-font-mono)" }}
                    className="kmo-tabular text-lg font-bold text-[var(--kmo-ink)] sm:text-xl"
                  >
                    {stat.val}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--kmo-ink-muted)]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Live Edge Code & Execution Sandbox */}
          <div className="min-w-0 lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--kmo-surface)",
                borderColor: "var(--kmo-line)",
                borderRadius: "var(--kmo-radius-md)",
                boxShadow: "var(--kmo-shadow-elevated)",
              }}
              className="overflow-hidden border"
            >
              {/* Product Switcher Tab Bar */}
              <div
                style={{
                  backgroundColor: "var(--kmo-recessed)",
                  borderColor: "var(--kmo-hairline)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2"
              >
                <div className="flex flex-wrap items-center gap-1">
                  {(["workers", "r2", "waf", "ai"] as const).map((tabKey) => {
                    const item = PRODUCT_DEMOS[tabKey];
                    const selected = productTab === tabKey;
                    return (
                      <button
                        key={tabKey}
                        type="button"
                        onClick={() => setProductTab(tabKey)}
                        style={{
                          backgroundColor: selected ? "var(--kmo-surface)" : "transparent",
                          color: selected ? "var(--kmo-primary-ink)" : "var(--kmo-ink-secondary)",
                          borderColor: selected ? "var(--kmo-hairline)" : "transparent",
                          borderRadius: "var(--kmo-radius-xs)",
                        }}
                        className="kmo-ctrl kmo-focus cursor-pointer border px-2.5 py-1 text-xs font-semibold"
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
                <KmoBadge tone={demo.tone} mono>
                  {demo.badge}
                </KmoBadge>
              </div>

              {/* Endpoint & Run Bar */}
              <div
                style={{ borderColor: "var(--kmo-hairline)" }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
              >
                <span
                  style={{ fontFamily: "var(--kmo-font-mono)" }}
                  className="truncate text-xs text-[var(--kmo-ink-secondary)]"
                >
                  {demo.endpoint}
                </span>
                <KmoButton
                  variant="primary"
                  size="sm"
                  loading={runningEdge}
                  onClick={handleRunSandbox}
                >
                  <Play size={11} />
                  <span>{isZh ? "边缘运行" : "Run Edge"}</span>
                </KmoButton>
              </div>

              {/* Code Surface */}
              <pre
                style={{
                  backgroundColor: "var(--kmo-code)",
                  fontFamily: "var(--kmo-font-mono)",
                  borderColor: "var(--kmo-hairline)",
                }}
                className="overflow-x-auto border-b p-4 text-xs leading-relaxed text-[var(--kmo-ink)]"
              >
                <code>{demo.code}</code>
              </pre>

              {/* Simulated Live Edge Response Headers */}
              <div className="space-y-2 p-3.5">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <KmoBadge tone={demo.id === "waf" ? "danger" : "success"} dot mono>
                      {demo.responseStatus}
                    </KmoBadge>
                    <span className="text-[var(--kmo-ink-muted)]">run #{runCount}</span>
                  </div>
                  <span className="kmo-tabular font-semibold text-[var(--kmo-primary-ink)]">
                    {demo.responseLatency}
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--kmo-recessed)",
                    borderColor: "var(--kmo-hairline)",
                    borderRadius: "var(--kmo-radius-xs)",
                  }}
                  className="grid grid-cols-1 gap-1.5 border p-2.5 font-mono text-[11px] sm:grid-cols-3"
                >
                  {demo.responseHeaders.map((h) => (
                    <div key={h.k} className="min-w-0">
                      <div className="truncate text-[var(--kmo-ink-muted)]">{h.k}</div>
                      <div className="truncate font-semibold text-[var(--kmo-ink)]">{h.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
        {/* Interactive Global Anycast Network Mesh & Live PoP Readout */}
        <section
          style={{
            backgroundColor: "var(--kmo-surface)",
            borderColor: "var(--kmo-hairline)",
            borderRadius: "var(--kmo-radius-md)",
            boxShadow: "var(--kmo-shadow-low)",
          }}
          className="overflow-hidden border"
        >
          <div
            style={{ borderColor: "var(--kmo-hairline)" }}
            className="flex flex-col justify-between gap-3 border-b p-4 sm:p-5 lg:flex-row lg:items-center"
          >
            <div>
              <div className="flex items-center gap-2">
                <Globe size={15} style={{ color: "var(--kmo-primary-ink)" }} />
                <h2
                  style={{ fontFamily: "var(--kmo-font-display)" }}
                  className="text-base font-bold tracking-[-0.015em] text-[var(--kmo-ink)] sm:text-lg"
                >
                  {isZh
                    ? "全球 Anycast 边缘拓扑与实时路由遥测"
                    : "Global Anycast Edge Mesh & Live PoP Telemetry"}
                </h2>
              </div>
              <p className="mt-1 text-xs text-[var(--kmo-ink-muted)]">
                {isZh
                  ? "选择任意核心 PoP 枢纽，查看实时隔离体吞吐、缓存命中与 DDoS 清洗状态。"
                  : "Select any regional Anycast hub to inspect live isolate throughput, cache hits, and edge scrubbing."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {REGIONS.map((region) => {
                const selected = region.key === regionKey;
                return (
                  <button
                    key={region.key}
                    type="button"
                    onClick={() => setRegionKey(region.key)}
                    style={{
                      backgroundColor: selected ? "var(--kmo-primary-soft)" : "var(--kmo-recessed)",
                      color: selected ? "var(--kmo-primary-ink)" : "var(--kmo-ink-secondary)",
                      borderColor: selected ? "var(--kmo-primary-border)" : "var(--kmo-hairline)",
                      borderRadius: "var(--kmo-radius-xs)",
                      fontFamily: "var(--kmo-font-mono)",
                    }}
                    className="kmo-ctrl kmo-focus cursor-pointer border px-2.5 py-1 text-xs font-semibold whitespace-nowrap"
                  >
                    {region.code}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Interactive Architectural SVG Edge Relay Mesh */}
            <div
              style={{
                backgroundColor: "var(--kmo-code)",
                borderColor: "var(--kmo-hairline)",
              }}
              className="border-b p-4 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0"
            >
              <svg
                viewBox="0 0 440 165"
                fill="none"
                className="h-44 w-full sm:h-52"
                role="img"
                aria-label={
                  isZh ? "全球 Anycast 边缘路由拓扑图" : "Global Anycast edge routing map"
                }
              >
                {/* Architectural Latitude / Longitude Grid */}
                {[30, 65, 100, 135].map((y) => (
                  <line
                    key={y}
                    x1="12"
                    y1={y}
                    x2="428"
                    y2={y}
                    stroke="var(--kmo-hairline)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                ))}
                {[60, 140, 220, 300, 380].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="14"
                    x2={x}
                    y2="150"
                    stroke="var(--kmo-hairline)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                ))}

                {/* Stylized Continental Silhouettes */}
                <path
                  d="M52 54 L138 48 L156 84 L126 112 L84 96 Z"
                  fill="var(--kmo-recessed)"
                  stroke="var(--kmo-line)"
                  strokeWidth="1"
                />
                <path
                  d="M190 44 L252 46 L264 90 L226 118 L194 94 Z"
                  fill="var(--kmo-recessed)"
                  stroke="var(--kmo-line)"
                  strokeWidth="1"
                />
                <path
                  d="M274 52 L378 50 L392 98 L334 128 L286 110 Z"
                  fill="var(--kmo-recessed)"
                  stroke="var(--kmo-line)"
                  strokeWidth="1"
                />

                {/* Signal Orange Anycast Backbone Arcs */}
                <path
                  d="M120 74 Q168 32 215 64"
                  stroke="var(--kmo-signal)"
                  strokeWidth="1.6"
                  strokeOpacity="0.85"
                />
                <path
                  d="M215 64 Q285 30 356 76"
                  stroke="var(--kmo-signal)"
                  strokeWidth="1.6"
                  strokeOpacity="0.85"
                />
                <path
                  d="M215 64 Q264 106 306 112"
                  stroke="var(--kmo-info-ink)"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />
                <path d="M306 112 Q340 102 356 76" stroke="var(--kmo-success)" strokeWidth="1.4" />

                {/* Clickable Regional PoP Markers */}
                {REGIONS.filter((r) => r.key !== "global").map((node) => {
                  const isActive = regionKey === "global" || regionKey === node.key;
                  return (
                    <g
                      key={node.key}
                      onClick={() => setRegionKey(node.key)}
                      style={{ cursor: "pointer" }}
                    >
                      {isActive ? (
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r="11"
                          fill="var(--kmo-signal)"
                          fillOpacity="0.18"
                        />
                      ) : null}
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={isActive ? 5 : 3.8}
                        fill={isActive ? "var(--kmo-signal)" : "var(--kmo-ink-muted)"}
                        stroke="var(--kmo-surface)"
                        strokeWidth="1.5"
                      />
                      <text
                        x={node.cx + 9}
                        y={node.cy + 3}
                        fill="var(--kmo-ink)"
                        fontSize="10"
                        fontWeight="600"
                        fontFamily="var(--kmo-font-mono)"
                      >
                        {node.code}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right Architectural Telemetry Readout */}
            <div className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3">
                  <span className="text-sm font-bold text-[var(--kmo-ink)]">
                    {isZh ? activeRegion.label.zh : activeRegion.label.en}
                  </span>
                  <KmoBadge tone="success" dot mono>
                    OPERATIONAL
                  </KmoBadge>
                </div>
                <KmoKeyValue
                  label={isZh ? "活跃节点容量" : "Active PoPs"}
                  value={activeRegion.pops}
                />
                <KmoKeyValue
                  label={isZh ? "实时边缘吞吐" : "Edge Throughput"}
                  value={activeRegion.throughput}
                />
                <KmoKeyValue
                  label={isZh ? "P99 冷启动耗时" : "P99 Isolate Startup"}
                  value={activeRegion.coldStart}
                />
                <KmoKeyValue
                  label={isZh ? "WAF 实时清洗" : "WAF Mitigated"}
                  value={activeRegion.mitigated}
                />
              </div>

              <div className="pt-4">
                <KmoMeter
                  label={isZh ? "分层缓存命中率" : "Tiered Cache Hit Ratio"}
                  valueText={activeRegion.cacheHit}
                  percent={Number.parseFloat(activeRegion.cacheHit)}
                  tone="brand"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Hairline-Ruled 4-Pillar Cloudflare Developer Platform Grid */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div
                style={{ fontFamily: "var(--kmo-font-mono)", color: "var(--kmo-primary-ink)" }}
                className="text-xs font-semibold tracking-[0.08em] uppercase"
              >
                {isZh ? "开发者平台能力矩阵" : "DEVELOPER PLATFORM PRIMITIVES"}
              </div>
              <h2
                style={{ fontFamily: "var(--kmo-font-display)" }}
                className="mt-1 text-xl font-bold tracking-[-0.02em] text-[var(--kmo-ink)] sm:text-2xl"
              >
                {isZh
                  ? "一套网络平面，统一计算、存储、数据库与安全"
                  : "One global plane for compute, storage, SQL, and AI"}
              </h2>
            </div>
            <span className="text-xs text-[var(--kmo-ink-muted)]">
              {isZh
                ? "原生兼容 TypeScript · Rust · WebAssembly"
                : "TypeScript · Rust · WebAssembly native"}
            </span>
          </div>

          <div
            style={{
              backgroundColor: "var(--kmo-surface)",
              borderColor: "var(--kmo-hairline)",
              borderRadius: "var(--kmo-radius-md)",
            }}
            className="grid grid-cols-1 divide-y divide-[var(--kmo-hairline)] overflow-hidden border md:grid-cols-2 md:divide-x md:divide-y lg:grid-cols-4 lg:divide-y-0"
          >
            {[
              {
                icon: Cpu,
                tone: "brand" as KmoTone,
                tag: "COMPUTE",
                title: "Workers & Durable Objects",
                desc: isZh
                  ? "基于 V8 隔离体的无服务器运行环境，内置全球一致性状态协调与 WebSocket 休眠。"
                  : "Serverless V8 isolates with strongly consistent stateful coordination and hibernatable WebSockets.",
                spec: "0ms cold start · 128 MB mem",
              },
              {
                icon: HardDrive,
                tone: "info" as KmoTone,
                tag: "OBJECT STORAGE",
                title: "R2 Zero-Egress Storage",
                desc: isZh
                  ? "兼容 S3 API 的分布式对象存储，面向多云与 AI 数据集提供永久零出站流量费用。"
                  : "S3-compatible distributed object storage with zero egress fees for media, builds, and datasets.",
                spec: "$0.00 egress · S3 API",
              },
              {
                icon: Database,
                tone: "success" as KmoTone,
                tag: "SERVERLESS SQL",
                title: "D1 & Edge KV",
                desc: isZh
                  ? "内置读取副本与时间点恢复的边缘 SQLite 数据库，搭配毫秒级全球键值读取。"
                  : "Edge-native SQLite with automatic read replication, time-travel backups, and global KV reads.",
                spec: "Point-in-time recovery",
              },
              {
                icon: Sparkles,
                tone: "ai" as KmoTone,
                tag: "INFERENCE & WAF",
                title: "Workers AI & Zero Trust",
                desc: isZh
                  ? "在边缘 GPU 上执行嵌入与推理，并通过统一 AI Gateway 与托管 WAF 保护每条路由。"
                  : "Run embeddings and inference on edge GPUs behind AI Gateway caching and managed WAF shielding.",
                spec: "180+ GPU PoPs · mTLS",
              },
            ].map((card) => (
              <article key={card.title} className="flex flex-col justify-between gap-4 p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <KmoBadge tone={card.tone} mono>
                      {card.tag}
                    </KmoBadge>
                    <card.icon size={16} style={{ color: "var(--kmo-ink-muted)" }} />
                  </div>
                  <h3
                    style={{ fontFamily: "var(--kmo-font-display)" }}
                    className="text-base font-bold text-[var(--kmo-ink)]"
                  >
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--kmo-ink-secondary)]">
                    {card.desc}
                  </p>
                </div>
                <div
                  style={{
                    borderColor: "var(--kmo-hairline)",
                    fontFamily: "var(--kmo-font-mono)",
                  }}
                  className="border-t pt-3 text-[11px] font-medium text-[var(--kmo-primary-ink)]"
                >
                  {card.spec}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Authentic Multi-Column Developer Platform Footer */}
      <footer
        style={{
          backgroundColor: "var(--kmo-surface)",
          borderColor: "var(--kmo-hairline)",
        }}
        className="mt-6 border-t"
      >
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-5">
            <div className="col-span-2 space-y-3 lg:col-span-2">
              <div className="flex items-center gap-2.5">
                <EdgeLoomMark className="h-6 w-6" />
                <span
                  style={{ fontFamily: "var(--kmo-font-display)" }}
                  className="text-sm font-bold text-[var(--kmo-ink)]"
                >
                  EdgeLoom Network
                </span>
              </div>
              <p className="max-w-xs text-xs leading-relaxed text-[var(--kmo-ink-muted)]">
                {isZh
                  ? "面向现代工程团队的全球 Anycast 计算、零出站存储与零信任边缘安全平面。"
                  : "Global Anycast compute, zero-egress storage, and Zero-Trust edge security for engineering teams."}
              </p>
              <KmoBadge tone="success" dot mono>
                {isZh ? "全部 330 节点运行正常" : "All 330 PoPs Operational"}
              </KmoBadge>
            </div>

            {[
              {
                heading: isZh ? "开发者平台" : "Platform",
                links: ["Workers", "R2 Storage", "D1 Database", "Workers AI"],
              },
              {
                heading: isZh ? "网络安全" : "Security",
                links: ["Anycast DNS", "Managed WAF", "Zero Trust mTLS", "DDoS Shield"],
              },
              {
                heading: isZh ? "工程资源" : "Resources",
                links: ["Wrangler CLI", "API Reference", "Network Status", "Changelog"],
              },
            ].map((col) => (
              <div key={col.heading} className="space-y-2.5">
                <div className="text-xs font-semibold text-[var(--kmo-ink)]">{col.heading}</div>
                <ul className="space-y-1.5 text-xs text-[var(--kmo-ink-muted)]">
                  {col.links.map((label) => (
                    <li key={label} className="hover:text-[var(--kmo-ink)]">
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{ borderColor: "var(--kmo-hairline)" }}
            className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t pt-4 font-mono text-[11px] text-[var(--kmo-ink-muted)]"
          >
            <span>© 2026 EdgeLoom Network · AS133350</span>
            <span className="inline-flex items-center gap-1.5">
              <Shield size={12} style={{ color: "var(--kmo-primary-ink)" }} />
              <span>TLS 1.3 · HTTP/3 · DNSSEC</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
