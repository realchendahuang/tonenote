import {
  Activity,
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  HeroButton,
  HeroCard,
  HeroChip,
  HeroSwitch,
  HeroTabs,
  LuminaPrismMark,
} from "../primitives";

type RuntimeTier = "edge" | "ai-gateway" | "kv-mesh";
type RegionCode = "hkg1" | "sfo1" | "fra1" | "nrt1";

const REGION_NODES: ReadonlyArray<{
  code: RegionCode;
  city: { zh: string; en: string };
  ttfb: string;
  rps: string;
  loadPct: number;
  status: "success" | "primary";
}> = [
  {
    code: "hkg1",
    city: { zh: "香港", en: "Hong Kong" },
    ttfb: "11.4 ms",
    rps: "124k/s",
    loadPct: 68,
    status: "success",
  },
  {
    code: "nrt1",
    city: { zh: "东京", en: "Tokyo" },
    ttfb: "12.9 ms",
    rps: "112k/s",
    loadPct: 62,
    status: "success",
  },
  {
    code: "sfo1",
    city: { zh: "旧金山", en: "San Francisco" },
    ttfb: "14.2 ms",
    rps: "98k/s",
    loadPct: 54,
    status: "primary",
  },
  {
    code: "fra1",
    city: { zh: "法兰克福", en: "Frankfurt" },
    ttfb: "15.1 ms",
    rps: "84k/s",
    loadPct: 49,
    status: "primary",
  },
];

export default function HeroUILandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tier, setTier] = React.useState<RuntimeTier>("edge");
  const [activeRegion, setActiveRegion] = React.useState<RegionCode>("hkg1");
  const [copiedCmd, setCopiedCmd] = React.useState(false);
  const [canaryTraffic, setCanaryTraffic] = React.useState(true);
  const [edgeCache, setEdgeCache] = React.useState(true);

  const tierSpecs: Record<
    RuntimeTier,
    {
      badge: { zh: string; en: string };
      headline: { zh: string; en: string };
      desc: { zh: string; en: string };
      cmd: string;
      snippet: string;
      metrics: Array<{ label: { zh: string; en: string }; value: string; chip: string }>;
    }
  > = {
    edge: {
      badge: { zh: "V8 零冷启动运行时", en: "Zero Cold-Start V8 Runtime" },
      headline: {
        zh: "在毫秒级边缘网络上发布零冷启动函数",
        en: "Ship global edge functions with zero cold starts.",
      },
      desc: {
        zh: "一次推送即可同步至全球 34 个低延迟节点。内置实时流量灰度、原子级版本回滚与通透的边缘延迟遥测。",
        en: "Deploy once across 34 low-latency edge PoPs with instant canary splits, atomic rollbacks, and live frosted latency telemetry.",
      },
      cmd: "npx lumina deploy --edge --region=global",
      snippet: `export default async function handler(req: Request) {\n  const region = req.headers.get("x-lumina-pop") ?? "${activeRegion}";\n  return Response.json({ region, cache: ${edgeCache}, canary: ${canaryTraffic} });\n}`,
      metrics: [
        {
          label: { zh: "全球中位 TTFB", en: "Global Median TTFB" },
          value: "13.8 ms",
          chip: "-4.1 ms",
        },
        { label: { zh: "峰值请求吞吐", en: "Peak Edge RPS" }, value: "418,200/s", chip: "99.99%" },
        { label: { zh: "原子回滚耗时", en: "Instant Rollback" }, value: "210 ms", chip: "Atomic" },
      ],
    },
    "ai-gateway": {
      badge: { zh: "兰紫多模型智能路由", en: "Orchid Multi-Model Routing" },
      headline: {
        zh: "统一流式推理缓存、自动容灾与 Token 护栏",
        en: "Unify streaming AI fallbacks, caching & budgets.",
      },
      desc: {
        zh: "基于语义缓存命中与实时延迟探测动态切流，将多模型网关尾部延迟降低 42%，并实时呈现链路 JSON 透视。",
        en: "Route prompts dynamically using live latency probes and semantic caching to trim tail latency by 42%.",
      },
      cmd: "npx lumina gateway link --fallback=orchid-v4",
      snippet: `export const route = defineGateway({\n  primary: "orchid-pro",\n  fallback: ["cobalt-flash", "edge-mini"],\n  semanticCache: ${edgeCache},\n  canarySplit: ${canaryTraffic ? "0.15" : "0.00"},\n});`,
      metrics: [
        {
          label: { zh: "语义缓存命中率", en: "Semantic Cache Hit" },
          value: "38.4%",
          chip: "+6.2%",
        },
        { label: { zh: "首 Token 响应", en: "Median TTFT" }, value: "148 ms", chip: "Stream" },
        {
          label: { zh: "月度成本节省", en: "Monthly Savings" },
          value: "$19,420",
          chip: "Verified",
        },
      ],
    },
    "kv-mesh": {
      badge: { zh: "强一致边缘键值网格", en: "Consistent Edge KV Mesh" },
      headline: {
        zh: "亚毫秒级读取的分布式配置与特性开关底座",
        en: "Sub-millisecond distributed state & feature flags.",
      },
      desc: {
        zh: "将路由规则、灰度比例与速率限制状态同步至用户最近的边缘节点，毫秒级生效且支持时间点快照恢复。",
        en: "Replicate feature flags, rate limits, and tenant config to the nearest edge node with point-in-time snapshots.",
      },
      cmd: "npx lumina kv sync --namespace=prod-flags",
      snippet: `const flags = await luminaKV.namespace("prod-flags").get({\n  pop: "${activeRegion}",\n  consistentRead: ${edgeCache},\n  canaryCohort: ${canaryTraffic},\n});`,
      metrics: [
        { label: { zh: "边缘读延迟 P99", en: "Edge Read P99" }, value: "1.9 ms", chip: "Local" },
        { label: { zh: "跨区收敛时间", en: "Global Propagation" }, value: "320 ms", chip: "Raft" },
        {
          label: { zh: "在线命名空间", en: "Active Namespaces" },
          value: "1,284",
          chip: "Encrypted",
        },
      ],
    },
  };

  const activeSpec = tierSpecs[tier];
  const selectedNode = REGION_NODES.find((n) => n.code === activeRegion) ?? REGION_NODES[0]!;

  const handleCopy = () => {
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1800);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--hru-bg-canvas)",
        color: "var(--hru-ink)",
        fontFamily: "var(--hru-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Full-Bleed Sticky Translucent Navigation Bar */}
      <nav className="hru-glass sticky top-0 z-10 border-b px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <LuminaPrismMark className="h-7 w-7" />
              <span className="text-sm font-bold tracking-[-0.02em] text-[var(--hru-ink)]">
                {isZh ? "流光边缘云 LuminaEdge" : "LuminaEdge"}
              </span>
            </div>
            <div className="hidden items-center gap-4 text-xs font-medium text-[var(--hru-ink-secondary)] md:flex">
              <button
                type="button"
                onClick={() => setTier("edge")}
                className="cursor-pointer transition-colors hover:text-[var(--hru-ink)]"
              >
                {isZh ? "边缘函数" : "Edge Runtime"}
              </button>
              <button
                type="button"
                onClick={() => setTier("ai-gateway")}
                className="cursor-pointer transition-colors hover:text-[var(--hru-ink)]"
              >
                {isZh ? "AI 网关" : "AI Gateway"}
              </button>
              <button
                type="button"
                onClick={() => setTier("kv-mesh")}
                className="cursor-pointer transition-colors hover:text-[var(--hru-ink)]"
              >
                {isZh ? "KV 网格" : "KV Mesh"}
              </button>
              <span className="text-[var(--hru-ink-muted)]">{isZh ? "定价" : "Pricing"}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <HeroChip variant="glass" tone="success" pulse>
              {isZh ? "34 节点在线" : "34 PoPs Live"}
            </HeroChip>
            <HeroButton variant="shadow" color="primary" size="sm" onClick={handleCopy}>
              <span>{isZh ? "立即部署" : "Deploy Now"}</span>
              <ArrowUpRight size={13} />
            </HeroButton>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
        {/* Open Luminous Hero Bento (HeroUI-style floating live cards over Obsidian / Pure White canvas) */}
        <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <HeroChip variant="glass" tone="primary" pulse>
                {activeSpec.badge[locale]}
              </HeroChip>
              <HeroChip variant="flat" tone="secondary">
                LuminaEdge · v2.7
              </HeroChip>
            </div>

            <h1 className="text-3xl leading-[1.1] font-bold tracking-[-0.035em] text-[var(--hru-ink)] sm:text-5xl">
              {activeSpec.headline[locale]}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[var(--hru-ink-secondary)] sm:text-base">
              {activeSpec.desc[locale]}
            </p>

            {/* Springy Pill Tabs to switch live runtime */}
            <div className="pt-1">
              <HeroTabs
                ariaLabel={isZh ? "核心产品引擎" : "Core Platform Engine"}
                value={tier}
                onChange={setTier}
                items={[
                  { id: "edge", label: isZh ? "边缘函数" : "Edge Runtime", badge: "13ms" },
                  { id: "ai-gateway", label: isZh ? "AI 网关" : "AI Gateway", badge: "Orchid" },
                  { id: "kv-mesh", label: isZh ? "KV 网格" : "KV Mesh", badge: "1.9ms" },
                ]}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <HeroButton variant="shadow" color="primary" size="md" onClick={handleCopy}>
                <Zap size={14} />
                <span>{isZh ? "创建边缘项目" : "Start Deploying"}</span>
              </HeroButton>
              <HeroButton
                variant="shadow"
                color="secondary"
                size="md"
                onClick={() => setTier(tier === "ai-gateway" ? "edge" : "ai-gateway")}
              >
                <Sparkles size={14} />
                <span>{isZh ? "体验兰紫路由" : "Explore Orchid AI"}</span>
              </HeroButton>
              <HeroButton variant="bordered" color="default" size="md" onClick={handleCopy}>
                {copiedCmd ? <Check size={14} /> : <Copy size={14} />}
                <span style={{ fontFamily: "var(--hru-font-mono)" }} className="text-xs">
                  {copiedCmd ? (isZh ? "已复制命令" : "Copied CLI") : activeSpec.cmd}
                </span>
              </HeroButton>
            </div>
          </div>

          {/* Right Floating Interactive Bento Stack */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            {/* Live Edge Config & Code Card */}
            <HeroCard className="space-y-4 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Terminal size={15} style={{ color: "var(--hru-primary-ink)" }} />
                  <span className="text-xs font-semibold text-[var(--hru-ink)]">
                    {isZh ? "实时运行时配置预览" : "Live Runtime Config Preview"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {REGION_NODES.map((node) => {
                    const selected = node.code === activeRegion;
                    return (
                      <button
                        key={node.code}
                        type="button"
                        onClick={() => setActiveRegion(node.code)}
                        style={{
                          backgroundColor: selected
                            ? "var(--hru-primary-soft)"
                            : "var(--hru-content-2)",
                          borderColor: selected ? "var(--hru-primary-border)" : "var(--hru-border)",
                          color: selected ? "var(--hru-primary-ink-soft)" : "var(--hru-ink-muted)",
                          fontFamily: "var(--hru-font-mono)",
                          borderRadius: "var(--hru-radius-pill)",
                        }}
                        className="hru-ctrl hru-focus cursor-pointer border px-2.5 py-0.5 text-[11px] font-semibold"
                      >
                        {node.code}
                      </button>
                    );
                  })}
                </div>
              </div>

              <pre
                style={{
                  backgroundColor: "var(--hru-content-2)",
                  borderColor: "var(--hru-border)",
                  borderRadius: "var(--hru-radius-md)",
                  fontFamily: "var(--hru-font-mono)",
                }}
                className="overflow-x-auto border p-3.5 text-[11.5px] leading-relaxed text-[var(--hru-ink-secondary)]"
              >
                {activeSpec.snippet}
              </pre>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div
                  style={{
                    backgroundColor: "var(--hru-content-2)",
                    borderColor: "var(--hru-border)",
                    borderRadius: "var(--hru-radius-md)",
                  }}
                  className="border p-3"
                >
                  <HeroSwitch
                    checked={canaryTraffic}
                    onChange={setCanaryTraffic}
                    label={isZh ? "15% 边缘灰度分流" : "15% Canary Split"}
                  />
                </div>
                <div
                  style={{
                    backgroundColor: "var(--hru-content-2)",
                    borderColor: "var(--hru-border)",
                    borderRadius: "var(--hru-radius-md)",
                  }}
                  className="border p-3"
                >
                  <HeroSwitch
                    checked={edgeCache}
                    onChange={setEdgeCache}
                    label={isZh ? "就近边缘缓存" : "Regional Edge Cache"}
                  />
                </div>
              </div>

              {/* Selected PoP Live Telemetry Row */}
              <div className="grid grid-cols-3 gap-2.5">
                {activeSpec.metrics.map((metric) => (
                  <div
                    key={`${tier}-${metric.value}`}
                    style={{
                      backgroundColor: "var(--hru-content-2)",
                      borderColor: "var(--hru-border)",
                      borderRadius: "var(--hru-radius-md)",
                    }}
                    className="hru-spring-in min-w-0 border p-3"
                  >
                    <div className="truncate text-[11px] text-[var(--hru-ink-muted)]">
                      {metric.label[locale]}
                    </div>
                    <div
                      style={{ fontFamily: "var(--hru-font-mono)" }}
                      className="hru-tabular mt-1 truncate text-base font-bold text-[var(--hru-ink)] sm:text-lg"
                    >
                      {metric.value}
                    </div>
                    <div className="mt-1.5">
                      <HeroChip
                        variant="glass"
                        tone={tier === "ai-gateway" ? "secondary" : "primary"}
                      >
                        {metric.chip}
                      </HeroChip>
                    </div>
                  </div>
                ))}
              </div>
            </HeroCard>

            {/* Regional PoP Telemetry Pill Strip */}
            <HeroCard className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
              <div className="flex items-center gap-2 text-xs">
                <Activity size={14} style={{ color: "var(--hru-emerald-ink)" }} />
                <span className="font-semibold text-[var(--hru-ink)]">
                  {selectedNode.city[locale]} ({selectedNode.code})
                </span>
                <span
                  style={{ fontFamily: "var(--hru-font-mono)" }}
                  className="hru-tabular text-[var(--hru-ink-muted)]"
                >
                  TTFB {selectedNode.ttfb} · {selectedNode.rps}
                </span>
              </div>
              <HeroChip variant="flat" tone={selectedNode.status}>
                {isZh ? `负载 ${selectedNode.loadPct}%` : `Load ${selectedNode.loadPct}%`}
              </HeroChip>
            </HeroCard>
          </div>
        </section>

        {/* 3-Column Feature Capabilities */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              Icon: Globe,
              tone: "primary" as const,
              chip: "34 PoPs",
              title: { zh: "泛播边缘分发", en: "Anycast Edge Routing" },
              body: {
                zh: "自动将动态流式页面与 API 请求导向最近边缘节点，保持亚 15ms 响应与零配置 TLS。",
                en: "Routes dynamic streaming pages and API calls to the nearest PoP with sub-15ms overhead and automatic TLS.",
              },
            },
            {
              Icon: Cpu,
              tone: "secondary" as const,
              chip: "Orchid AI",
              title: { zh: "语义级模型编排", en: "Semantic Model Mesh" },
              body: {
                zh: "在主备推理供应商之间无感切换，实时追踪单次请求的 Token 消耗、延迟分位与缓存命中。",
                en: "Seamlessly balances traffic across inference providers while surfacing per-request token cost and P95 latency.",
              },
            },
            {
              Icon: ShieldCheck,
              tone: "success" as const,
              chip: "SOC2 Type II",
              title: { zh: "零信任密钥隔离", en: "Zero-Trust Secret Isolation" },
              body: {
                zh: "每个租户运行于独立 V8 隔离沙箱，结合通行密钥认证与细粒度环境令牌审计日志。",
                en: "Isolates every tenant inside dedicated V8 sandboxes backed by passkey auth and scoped environment tokens.",
              },
            },
          ].map((item) => {
            const Icon = item.Icon;
            return (
              <HeroCard key={item.chip} className="space-y-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <div
                    style={{
                      backgroundColor:
                        item.tone === "primary"
                          ? "var(--hru-primary-soft)"
                          : item.tone === "secondary"
                            ? "var(--hru-orchid-soft)"
                            : "var(--hru-emerald-soft)",
                      color:
                        item.tone === "primary"
                          ? "var(--hru-primary-ink-soft)"
                          : item.tone === "secondary"
                            ? "var(--hru-orchid-ink)"
                            : "var(--hru-emerald-ink)",
                      borderRadius: "var(--hru-radius-md)",
                    }}
                    className="flex h-9 w-9 items-center justify-center"
                  >
                    <Icon size={18} />
                  </div>
                  <HeroChip variant="flat" tone={item.tone}>
                    {item.chip}
                  </HeroChip>
                </div>
                <h2 className="text-sm font-semibold text-[var(--hru-ink)] sm:text-base">
                  {item.title[locale]}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--hru-ink-secondary)]">
                  {item.body[locale]}
                </p>
              </HeroCard>
            );
          })}
        </section>

        {/* Compact Platform Footer */}
        <footer
          style={{ borderColor: "var(--hru-border)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs text-[var(--hru-ink-muted)]"
        >
          <span className="inline-flex items-center gap-1.5">
            <Layers size={13} />
            <span>
              {isZh
                ? "LuminaEdge Cloud · 边缘计算与 AI 网关基础设施"
                : "LuminaEdge Cloud · Edge Compute & AI Gateway"}
            </span>
          </span>
          <span style={{ fontFamily: "var(--hru-font-mono)" }}>99.99% Global SLA · TLS 1.3</span>
        </footer>
      </main>
    </div>
  );
}
