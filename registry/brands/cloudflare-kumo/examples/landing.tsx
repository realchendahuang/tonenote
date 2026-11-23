import { Activity, ArrowUpRight, Globe, Radio, ShieldCheck, Zap } from "lucide-react";
import * as React from "react";
import {
  EdgeLoomMark,
  KmoBadge,
  KmoBanner,
  KmoButton,
  KmoPanel,
  type KmoTone,
} from "../primitives";

type RegionKey = "global" | "nrt" | "fra" | "iad";

interface RegionTelemetry {
  key: RegionKey;
  code: string;
  label: { zh: string; en: string };
  pops: string;
  reqPerSec: string;
  p99ColdStart: string;
  cacheHit: string;
  wafBlocked: string;
  workers: Array<{
    script: string;
    route: string;
    cpuMs: string;
    errPct: string;
    status: string;
    tone: KmoTone;
  }>;
}

const REGIONS: RegionTelemetry[] = [
  {
    key: "global",
    code: "ANYCAST",
    label: { zh: "全球 Anycast", en: "Global Anycast" },
    pops: "312 PoPs",
    reqPerSec: "1.84M/s",
    p99ColdStart: "1.4 ms",
    cacheHit: "96.8%",
    wafBlocked: "14,290",
    workers: [
      {
        script: "edge-auth-gate",
        route: "auth.edgeloom.dev/*",
        cpuMs: "0.82 ms",
        errPct: "0.00%",
        status: "200 OK",
        tone: "success",
      },
      {
        script: "graphql-kv-router",
        route: "api.edgeloom.dev/v2/*",
        cpuMs: "1.35 ms",
        errPct: "0.01%",
        status: "PROXIED",
        tone: "brand",
      },
      {
        script: "media-image-resize",
        route: "cdn.edgeloom.dev/img/*",
        cpuMs: "2.10 ms",
        errPct: "0.04%",
        status: "HIT 98%",
        tone: "info",
      },
    ],
  },
  {
    key: "nrt",
    code: "NRT",
    label: { zh: "亚太 · 东京", en: "APAC · Tokyo" },
    pops: "48 PoPs",
    reqPerSec: "462K/s",
    p99ColdStart: "1.1 ms",
    cacheHit: "97.9%",
    wafBlocked: "3,810",
    workers: [
      {
        script: "apac-checkout-edge",
        route: "pay.edgeloom.dev/jp/*",
        cpuMs: "0.74 ms",
        errPct: "0.00%",
        status: "200 OK",
        tone: "success",
      },
      {
        script: "graphql-kv-router",
        route: "api.edgeloom.dev/v2/*",
        cpuMs: "1.08 ms",
        errPct: "0.00%",
        status: "PROXIED",
        tone: "brand",
      },
      {
        script: "bot-rate-limiter",
        route: "login.edgeloom.dev/*",
        cpuMs: "0.51 ms",
        errPct: "0.02%",
        status: "CHALLENGE",
        tone: "warning",
      },
    ],
  },
  {
    key: "fra",
    code: "FRA",
    label: { zh: "欧洲 · 法兰克福", en: "EU · Frankfurt" },
    pops: "94 PoPs",
    reqPerSec: "618K/s",
    p99ColdStart: "1.3 ms",
    cacheHit: "95.4%",
    wafBlocked: "6,140",
    workers: [
      {
        script: "gdpr-data-pin",
        route: "eu.edgeloom.dev/*",
        cpuMs: "0.95 ms",
        errPct: "0.00%",
        status: "EU-PIN",
        tone: "info",
      },
      {
        script: "edge-auth-gate",
        route: "auth.edgeloom.dev/*",
        cpuMs: "0.79 ms",
        errPct: "0.00%",
        status: "200 OK",
        tone: "success",
      },
      {
        script: "waf-geo-shield",
        route: "admin.edgeloom.dev/*",
        cpuMs: "0.62 ms",
        errPct: "0.00%",
        status: "BLOCK 403",
        tone: "danger",
      },
    ],
  },
  {
    key: "iad",
    code: "IAD",
    label: { zh: "北美 · 阿什本", en: "US · Ashburn" },
    pops: "110 PoPs",
    reqPerSec: "760K/s",
    p99ColdStart: "1.5 ms",
    cacheHit: "97.1%",
    wafBlocked: "4,340",
    workers: [
      {
        script: "realtime-ws-relay",
        route: "ws.edgeloom.dev/stream",
        cpuMs: "1.48 ms",
        errPct: "0.01%",
        status: "PROXIED",
        tone: "brand",
      },
      {
        script: "r2-artifact-mirror",
        route: "pkg.edgeloom.dev/*",
        cpuMs: "0.88 ms",
        errPct: "0.00%",
        status: "200 OK",
        tone: "success",
      },
      {
        script: "graphql-kv-router",
        route: "api.edgeloom.dev/v2/*",
        cpuMs: "1.22 ms",
        errPct: "0.01%",
        status: "HIT 97%",
        tone: "info",
      },
    ],
  },
];

export default function KumoLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [regionKey, setRegionKey] = React.useState<RegionKey>("global");
  const [deploying, setDeploying] = React.useState(false);
  const [deployRev, setDeployRev] = React.useState("rev-94c8f2");

  const active = REGIONS.find((r) => r.key === regionKey) ?? REGIONS[0];

  const handleDeploy = () => {
    setDeploying(true);
    window.setTimeout(() => {
      setDeploying(false);
      setDeployRev("rev-94c9a0");
    }, 520);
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
      {/* Crisp 1px Edge Top Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--kmo-surface)",
          borderColor: "var(--kmo-hairline)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <EdgeLoomMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold sm:text-base">
                  {isZh ? "织云边缘网络 · EdgeLoom" : "EdgeLoom Network"}
                </span>
                <KmoBadge tone="brand" dot pulse mono>
                  {active.code} · {active.pops}
                </KmoBadge>
              </div>
              <p className="text-xs text-[var(--kmo-ink-muted)]">
                {isZh
                  ? "Workers 隔离体计算、Anycast DNS 与零信任 WAF 开发者平台"
                  : "Workers isolate compute, Anycast DNS & Zero-Trust WAF control plane"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <KmoBadge tone="neutral" mono>
              {deployRev}
            </KmoBadge>
            <KmoButton variant="primary" size="sm" loading={deploying} onClick={handleDeploy}>
              <Zap size={13} />
              <span>{isZh ? "全球热部署" : "Deploy Edge"}</span>
            </KmoButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* Technical 1px Grid Hero with Anycast PoP Selector */}
        <section
          style={{
            backgroundColor: "var(--kmo-surface)",
            borderColor: "var(--kmo-hairline)",
            borderRadius: "var(--kmo-radius-md)",
            boxShadow: "var(--kmo-shadow-low)",
          }}
          className="overflow-hidden border"
        >
          <div style={{ backgroundColor: "var(--kmo-signal)" }} className="h-[3px] w-full" />
          <div className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <KmoBadge tone="success" dot mono>
                  HTTP/3 · QUIC
                </KmoBadge>
                <span
                  style={{ fontFamily: "var(--kmo-font-mono)" }}
                  className="kmo-tabular text-xs text-[var(--kmo-ink-muted)]"
                >
                  edgeloom.dev · AS133350
                </span>
              </div>
              <h1 className="text-xl font-bold tracking-[-0.02em] text-[var(--kmo-ink)] sm:text-2xl">
                {isZh
                  ? "在距用户 1 毫秒处执行边缘逻辑与安全清洗"
                  : "Sub-Millisecond Edge Routing & Isolate Telemetry"}
              </h1>
              <p className="max-w-2xl text-xs leading-relaxed text-[var(--kmo-ink-secondary)] sm:text-sm">
                {isZh
                  ? "采用三阶语义表面与 1px 边缘网格细线构建，无需零散暗色覆盖即可在暖石白与曜石黑模式间无缝切换。"
                  : "Engineered with three-tier semantic surfaces and crisp 1px hairlines so light warm-stone and dark obsidian modes stay equally legible."}
              </p>
            </div>

            {/* Live Anycast Region Switcher */}
            <div
              style={{
                backgroundColor: "var(--kmo-recessed)",
                borderColor: "var(--kmo-hairline)",
                borderRadius: "var(--kmo-radius-sm)",
              }}
              className="flex flex-wrap items-center gap-1 self-start border p-1 lg:self-center"
            >
              {REGIONS.map((region) => {
                const selected = region.key === regionKey;
                return (
                  <button
                    key={region.key}
                    type="button"
                    onClick={() => setRegionKey(region.key)}
                    style={{
                      backgroundColor: selected ? "var(--kmo-surface)" : "transparent",
                      color: selected ? "var(--kmo-primary-ink)" : "var(--kmo-ink-secondary)",
                      borderRadius: "var(--kmo-radius-xs)",
                    }}
                    className="kmo-ctrl kmo-focus inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap"
                  >
                    <Globe size={12} />
                    <span>{isZh ? region.label.zh : region.label.en}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 1px Hairline Bordered KPI Telemetry Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: isZh ? "边缘吞吐量" : "Edge Throughput",
              val: active.reqPerSec,
              badge: active.code,
              tone: "brand" as KmoTone,
            },
            {
              label: isZh ? "P99 冷启动耗时" : "P99 Isolate Cold Start",
              val: active.p99ColdStart,
              badge: "V8 Isolate",
              tone: "success" as KmoTone,
            },
            {
              label: isZh ? "边缘缓存命中率" : "Edge Cache Hit Ratio",
              val: active.cacheHit,
              badge: "Tiered KV",
              tone: "info" as KmoTone,
            },
            {
              label: isZh ? "WAF 实时拦截" : "WAF Blocked (1h)",
              val: active.wafBlocked,
              badge: "Managed",
              tone: "warning" as KmoTone,
            },
          ].map((stat) => (
            <KmoPanel key={stat.label} bodyClassName="p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--kmo-ink-muted)]">
                  {stat.label}
                </span>
                <KmoBadge tone={stat.tone} mono>
                  {stat.badge}
                </KmoBadge>
              </div>
              <div
                style={{ fontFamily: "var(--kmo-font-mono)" }}
                className="kmo-tabular mt-2.5 text-2xl font-bold text-[var(--kmo-ink)]"
              >
                {stat.val}
              </div>
            </KmoPanel>
          ))}
        </div>

        {/* Active Workers Table & Edge Health Banner */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <KmoPanel
            className="lg:col-span-8"
            header={
              <span className="inline-flex items-center gap-2">
                <Activity size={15} style={{ color: "var(--kmo-primary-ink)" }} />
                <span>
                  {isZh
                    ? `${active.label.zh} · 活跃 Workers 路由`
                    : `${active.label.en} · Active Workers Isolates`}
                </span>
              </span>
            }
            extra={
              <span
                style={{ fontFamily: "var(--kmo-font-mono)" }}
                className="text-xs text-[var(--kmo-ink-muted)]"
              >
                TLS 1.3 · HTTP/3
              </span>
            }
            bodyClassName="p-0"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--kmo-recessed)",
                      borderColor: "var(--kmo-hairline)",
                    }}
                    className="border-b font-mono text-[11px] font-semibold text-[var(--kmo-ink-muted)]"
                  >
                    <th className="px-4 py-2.5 whitespace-nowrap">WORKER</th>
                    <th className="px-4 py-2.5 whitespace-nowrap">ROUTE</th>
                    <th className="px-4 py-2.5 text-right whitespace-nowrap">CPU P95</th>
                    <th className="px-4 py-2.5 whitespace-nowrap">VERDICT</th>
                  </tr>
                </thead>
                <tbody>
                  {active.workers.map((w) => (
                    <tr
                      key={w.script}
                      style={{ borderColor: "var(--kmo-hairline)" }}
                      className="border-b last:border-b-0"
                    >
                      <td
                        style={{ fontFamily: "var(--kmo-font-mono)" }}
                        className="px-4 py-3 font-semibold whitespace-nowrap text-[var(--kmo-ink)]"
                      >
                        {w.script}
                      </td>
                      <td
                        style={{ fontFamily: "var(--kmo-font-mono)" }}
                        className="px-4 py-3 whitespace-nowrap text-[var(--kmo-ink-secondary)]"
                      >
                        {w.route}
                      </td>
                      <td
                        style={{ fontFamily: "var(--kmo-font-mono)" }}
                        className="kmo-tabular px-4 py-3 text-right whitespace-nowrap text-[var(--kmo-ink)]"
                      >
                        {w.cpuMs}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <KmoBadge tone={w.tone} mono>
                          {w.status}
                        </KmoBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </KmoPanel>

          <KmoPanel
            className="lg:col-span-4"
            header={
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={15} style={{ color: "var(--kmo-primary-ink)" }} />
                <span>{isZh ? "边缘运行态势" : "Edge Control Posture"}</span>
              </span>
            }
          >
            <div className="space-y-3.5">
              <KmoBanner
                tone="info"
                title={isZh ? "DNSSEC 自动密钥轮换已就绪" : "DNSSEC Key Rollover Armed"}
                description={
                  isZh
                    ? "edgeloom.dev 区域 DS 记录已在全球根镜像完成传播验证。"
                    : "Zone DS records verified across global authoritative mirrors."
                }
              />
              <div className="space-y-2 pt-1">
                {[
                  {
                    zh: "管理 Workers 路由与 DNS 代理",
                    en: "Workers Routes & DNS Proxy",
                    tag: "Console",
                  },
                  {
                    zh: "打开 Edge Tail 实时请求追踪",
                    en: "Open Live Edge Tail Stream",
                    tag: "Live",
                  },
                  {
                    zh: "签发最小权限 CIDR API Token",
                    en: "Issue CIDR-Scoped API Token",
                    tag: "Zero-Trust",
                  },
                ].map((item) => (
                  <div
                    key={item.en}
                    style={{
                      borderColor: "var(--kmo-hairline)",
                      borderRadius: "var(--kmo-radius-sm)",
                    }}
                    className="flex items-center justify-between gap-2 border px-3 py-2.5 text-xs sm:text-sm"
                  >
                    <span className="min-w-0 truncate font-medium text-[var(--kmo-ink)]">
                      {isZh ? item.zh : item.en}
                    </span>
                    <span
                      style={{ fontFamily: "var(--kmo-font-mono)" }}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--kmo-primary-ink)]"
                    >
                      <Radio size={11} />
                      <span>{item.tag}</span>
                      <ArrowUpRight size={12} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </KmoPanel>
        </div>
      </main>
    </div>
  );
}
