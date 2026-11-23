import { ArrowUpRight, Cpu, Globe, ShieldCheck, Sparkles, Terminal, Zap } from "lucide-react";
import * as React from "react";
import { HeroButton, HeroCard, HeroChip, HeroTabs, LuminaPrismMark } from "../primitives";

type RuntimeTier = "edge" | "ai-gateway" | "kv-mesh";

export default function HeroUILandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tier, setTier] = React.useState<RuntimeTier>("edge");
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const tierSpecs: Record<
    RuntimeTier,
    {
      badge: { zh: string; en: string };
      headline: { zh: string; en: string };
      desc: { zh: string; en: string };
      cmd: string;
      metrics: Array<{ label: { zh: string; en: string }; value: string; chip: string }>;
    }
  > = {
    edge: {
      badge: { zh: "V8 零冷启动运行时", en: "Zero Cold-Start V8 Runtime" },
      headline: {
        zh: "在黑曜石级丝滑控制面上发布全球边缘函数",
        en: "Ship Global Edge Functions with Fluid Precision",
      },
      desc: {
        zh: "一次推送即可同步至全球 34 个低延迟节点。内置 React Aria 无障碍原语风格控制台与实时毛玻璃延迟遥测。",
        en: "Deploy once across 34 low-latency edge PoPs with live frosted telemetry chips and zero-downtime canary rollouts.",
      },
      cmd: "npx lumina deploy --edge --region=global",
      metrics: [
        {
          label: { zh: "全球中位 TTFB", en: "Global Median TTFB" },
          value: "13.8 ms",
          chip: "-4.1 ms",
        },
        { label: { zh: "峰值请求吞吐", en: "Peak Edge RPS" }, value: "418,200/s", chip: "99.99%" },
        { label: { zh: "回滚切换耗时", en: "Instant Rollback" }, value: "210 ms", chip: "Atomic" },
      ],
    },
    "ai-gateway": {
      badge: { zh: "兰紫多模型智能路由", en: "Orchid Multi-Model Routing" },
      headline: {
        zh: "统一流式推理缓存、自动容灾与 Token 护栏",
        en: "Unify Streaming AI Fallbacks, Caching & Budgets",
      },
      desc: {
        zh: "基于语义缓存命中与实时延迟探测动态切流，将多模型网关延迟降低 42%，并实时呈现链路 JSON 透视。",
        en: "Route prompts dynamically using live latency probes and semantic caching to trim tail latency by 42%.",
      },
      cmd: "npx lumina gateway link --fallback=orchid-v4",
      metrics: [
        {
          label: { zh: "语义缓存命中率", en: "Semantic Cache Hit" },
          value: "38.4%",
          chip: "+6.2%",
        },
        { label: { zh: "首 Token 响应", en: "Median TTFT" }, value: "148 ms", chip: "Stream" },
        {
          label: { zh: "月度成本节省", en: "Monthly Token Savings" },
          value: "$19,420",
          chip: "Verified",
        },
      ],
    },
    "kv-mesh": {
      badge: { zh: "强一致边缘键值网格", en: "Consistent Edge KV Mesh" },
      headline: {
        zh: "亚毫秒级读取的分布式配置与特性开关底座",
        en: "Sub-Millisecond Distributed State & Feature Flags",
      },
      desc: {
        zh: "将路由规则、灰度比例与速率限制状态同步至用户最近的边缘节点，毫秒级生效且支持时间点快照恢复。",
        en: "Replicate feature flags, rate limits, and tenant config to the nearest edge node with point-in-time snapshots.",
      },
      cmd: "npx lumina kv sync --namespace=prod-flags",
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
      {/* Sticky Translucent Frosted Header */}
      <header className="hru-glass border-b px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <LuminaPrismMark className="h-7 w-7" />
            <div>
              <div className="text-sm font-bold text-[var(--hru-ink)]">
                {isZh ? "流光边缘云 · LuminaEdge" : "LuminaEdge Cloud"}
              </div>
              <div className="text-[11px] text-[var(--hru-ink-muted)]">
                {isZh ? "现代边缘函数与 AI 网关基础设施" : "Fluid Edge Runtime & AI Gateway"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <HeroChip variant="glass" tone="success" pulse>
              {isZh ? "34 节点在线" : "34 PoPs Live"}
            </HeroChip>
            <HeroButton
              variant="flat"
              color="default"
              size="sm"
              onClick={() => setTier("ai-gateway")}
            >
              {isZh ? "AI 网关" : "AI Gateway"}
            </HeroButton>
            <HeroButton variant="shadow" color="primary" size="sm" onClick={handleCopy}>
              <span>{isZh ? "立即部署" : "Deploy Now"}</span>
              <ArrowUpRight size={13} />
            </HeroButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Hero Plate */}
        <HeroCard className="relative overflow-hidden p-5 sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl min-w-0 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <HeroChip variant="glass" tone="primary" pulse>
                  {activeSpec.badge[locale]}
                </HeroChip>
                <HeroChip variant="flat" tone="secondary">
                  HeroUI Fluid · v2.7
                </HeroChip>
              </div>

              <h1 className="text-2xl leading-[1.16] font-bold tracking-[-0.03em] text-[var(--hru-ink)] sm:text-4xl">
                {activeSpec.headline[locale]}
              </h1>

              <p className="text-xs leading-relaxed text-[var(--hru-ink-secondary)] sm:text-sm">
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
                  <Terminal size={14} />
                  <span style={{ fontFamily: "var(--hru-font-mono)" }} className="text-xs">
                    {copiedCmd ? (isZh ? "已复制 CLI 命令" : "Copied CLI") : activeSpec.cmd}
                  </span>
                </HeroButton>
              </div>
            </div>

            {/* Right Luminous Live Telemetry Stack */}
            <div className="w-full shrink-0 space-y-3 lg:w-80">
              {activeSpec.metrics.map((metric) => (
                <div
                  key={`${tier}-${metric.value}`}
                  style={{
                    backgroundColor: "var(--hru-content-2)",
                    borderColor: "var(--hru-border)",
                    borderRadius: "var(--hru-radius-md)",
                  }}
                  className="hru-spring-in flex items-center justify-between gap-3 border p-3.5"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs text-[var(--hru-ink-muted)]">
                      {metric.label[locale]}
                    </div>
                    <div
                      style={{ fontFamily: "var(--hru-font-mono)" }}
                      className="hru-tabular mt-1 text-xl font-bold text-[var(--hru-ink)]"
                    >
                      {metric.value}
                    </div>
                  </div>
                  <HeroChip variant="glass" tone={tier === "ai-gateway" ? "secondary" : "primary"}>
                    {metric.chip}
                  </HeroChip>
                </div>
              ))}
            </div>
          </div>
        </HeroCard>

        {/* 3-Column Feature Capabilities */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              Icon: Globe,
              tone: "primary" as const,
              chip: "34 PoPs",
              title: { zh: "泛播边缘分发", en: "Anycast Edge Routing" },
              body: {
                zh: "自动将动态 React 流式页面与 API 请求导向最近边缘节点，保持亚 15ms 响应与零配置 TLS。",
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
              chip: "SOC2 + AA",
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
      </main>
    </div>
  );
}
