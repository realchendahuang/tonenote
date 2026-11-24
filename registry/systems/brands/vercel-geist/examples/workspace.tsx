import {
  Activity,
  ExternalLink,
  GitBranch,
  GitCommit,
  Globe,
  RefreshCw,
  Search,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  ApexApertureMark,
  GeistButton,
  GeistCrosshairFrame,
  GeistIcon,
  GeistSegmentedControl,
  GeistStatusPill,
  type GeistStatusTone,
} from "../primitives";

type TimeWindow = "1h" | "24h" | "7d";

interface DeploymentRow {
  id: string;
  branch: string;
  sha: string;
  message: { zh: string; en: string };
  env: "Production" | "Preview";
  status: GeistStatusTone;
  duration: string;
  age: { zh: string; en: string };
  logs: string[];
}

const DEPLOYMENTS: DeploymentRow[] = [
  {
    id: "dpl_9f4a21c",
    branch: "main",
    sha: "9f4a21c",
    message: {
      zh: "feat(edge): 启用全球增量缓存预热",
      en: "feat(edge): enable global ISR cache prewarming",
    },
    env: "Production",
    status: "ready",
    duration: "38s",
    age: { zh: "3 分钟前", en: "3m ago" },
    logs: [
      "14:18:02.104  Cloning github.com/apex-labs/storefront (main@9f4a21c)",
      "14:18:04.412  Restored pnpm store cache (1,482 packages in 1.1s)",
      "14:18:19.890  Compiled 42 static routes + 6 Edge Middleware bundles",
      "14:18:36.211  Edge cache manifest replicated to 35 global POPs",
      "14:18:40.002  Deployment ready → https://apex-storefront.dev",
    ],
  },
  {
    id: "dpl_c81e04b",
    branch: "feat/ai-sdk-stream",
    sha: "c81e04b",
    message: {
      zh: "chore(stream): 优化 SSE 首字节响应延迟",
      en: "chore(stream): cut SSE first-byte latency on edge runtime",
    },
    env: "Preview",
    status: "building",
    duration: "14s…",
    age: { zh: "刚刚", en: "Just now" },
    logs: [
      "14:21:11.018  Cloning github.com/apex-labs/storefront (feat/ai-sdk-stream@c81e04b)",
      "14:21:13.902  Running turbo build --filter=web...",
      "14:21:20.440  Bundling /api/stream (Edge V8 Isolate, 48.2 kB gzip)",
      "14:21:25.110  Verifying TypeScript declarations & CSP headers...",
    ],
  },
  {
    id: "dpl_4a92fd1",
    branch: "fix/geo-header",
    sha: "4a92fd1",
    message: {
      zh: "fix(middleware): 补充亚太边缘节点地理回退",
      en: "fix(middleware): add APAC edge geo fallback header",
    },
    env: "Preview",
    status: "preview",
    duration: "31s",
    age: { zh: "42 分钟前", en: "42m ago" },
    logs: [
      "13:39:04.310  Cloning github.com/apex-labs/storefront (fix/geo-header@4a92fd1)",
      "13:39:21.774  Middleware edge-geo.ts compiled cleanly (11.4 kB)",
      "13:39:35.019  Preview live → https://geo-header-preview.apex-storefront.dev",
    ],
  },
  {
    id: "dpl_e071bc8",
    branch: "exp/wasm-image",
    sha: "e071bc8",
    message: {
      zh: "exp(img): 尝试 WASM 边缘图像压缩",
      en: "exp(img): test WASM edge image compression worker",
    },
    env: "Preview",
    status: "error",
    duration: "19s",
    age: { zh: "2 小时前", en: "2h ago" },
    logs: [
      "12:14:02.119  Cloning github.com/apex-labs/storefront (exp/wasm-image@e071bc8)",
      "12:14:15.882  ERROR: Edge function exceeded 4 MB compressed size limit (4.62 MB)",
      "12:14:16.004  Build failed with exit code 1 — see docs/edge-limits",
    ],
  },
];

const TELEMETRY_MAP: Record<
  TimeWindow,
  { reqs: string; hitRate: string; p99: string; errRate: string; bars: number[] }
> = {
  "1h": {
    reqs: "148.2K",
    hitRate: "96.8%",
    p99: "34ms",
    errRate: "0.01%",
    bars: [45, 52, 48, 61, 70, 66, 74, 82, 79, 88, 84, 91],
  },
  "24h": {
    reqs: "3.42M",
    hitRate: "95.4%",
    p99: "39ms",
    errRate: "0.02%",
    bars: [38, 44, 55, 62, 71, 68, 80, 94, 86, 77, 83, 89],
  },
  "7d": {
    reqs: "24.8M",
    hitRate: "94.9%",
    p99: "41ms",
    errRate: "0.02%",
    bars: [50, 58, 64, 60, 72, 78, 82, 85, 80, 88, 92, 95],
  },
};

const DOMAINS = [
  {
    host: "apex-storefront.dev",
    target: "Production (main)",
    ssl: "TLS 1.3",
    status: "ready" as const,
  },
  {
    host: "docs.apex-storefront.dev",
    target: "Production (main)",
    ssl: "TLS 1.3",
    status: "ready" as const,
  },
  {
    host: "staging.apex-storefront.dev",
    target: "Preview (feat/*)",
    ssl: "Renewing",
    status: "building" as const,
  },
];

export default function GeistWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [windowRange, setWindowRange] = React.useState<TimeWindow>("24h");
  const [selectedId, setSelectedId] = React.useState<string>(DEPLOYMENTS[0].id);
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | GeistStatusTone>("all");

  const telemetry = TELEMETRY_MAP[windowRange];
  const selectedDep = DEPLOYMENTS.find((d) => d.id === selectedId) ?? DEPLOYMENTS[0];

  const visibleDeps = DEPLOYMENTS.filter((d) => {
    if (statusFilter !== "all" && d.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        d.branch.toLowerCase().includes(q) ||
        d.sha.toLowerCase().includes(q) ||
        d.message[locale].toLowerCase().includes(q)
      );
    }
    return true;
  });

  const statusText = (s: GeistStatusTone) => {
    if (s === "ready") return isZh ? "就绪 Ready" : "Ready";
    if (s === "building") return isZh ? "构建中" : "Building";
    if (s === "preview") return isZh ? "预览 Preview" : "Preview";
    if (s === "error") return isZh ? "失败 Error" : "Error";
    return isZh ? "排队中" : "Queued";
  };

  return (
    <div
      style={{
        backgroundColor: "var(--gst-bg-200)",
        color: "var(--gst-gray-1000)",
        fontFamily: "var(--gst-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Project Sub-Header */}
      <header
        style={{
          backgroundColor: "var(--gst-bg-100)",
          borderColor: "var(--gst-guide-color)",
        }}
        className="border-b"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <ApexApertureMark className="h-4 w-4 text-[var(--gst-gray-1000)]" />
            <span className="text-[var(--gst-gray-700)]">/</span>
            <span className="font-medium text-[var(--gst-gray-900)]">apex-labs</span>
            <span className="text-[var(--gst-gray-700)]">/</span>
            <span className="font-semibold text-[var(--gst-gray-1000)]">apex-storefront</span>
            <GeistStatusPill tone="ready" pulse>
              Production
            </GeistStatusPill>
          </div>
          <div className="flex items-center gap-2">
            <GeistSegmentedControl
              value={windowRange}
              onChange={setWindowRange}
              options={[
                { value: "1h", label: "1h" },
                { value: "24h", label: "24h" },
                { value: "7d", label: "7d" },
              ]}
            />
            <GeistButton variant="primary" size="sm">
              <span>{isZh ? "访问线上" : "Visit"}</span>
              <ExternalLink size={12} />
            </GeistButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Edge Telemetry Strip */}
        <GeistCrosshairFrame className="bg-[var(--gst-bg-100)]">
          <div className="grid divide-y divide-[var(--gst-guide-color)] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {[
              { label: isZh ? "边缘总请求" : "Edge Requests", val: telemetry.reqs, sub: "+12.4%" },
              {
                label: isZh ? "缓存命中率" : "Edge Cache Hit",
                val: telemetry.hitRate,
                sub: "ISR + CDN",
              },
              {
                label: isZh ? "P99 响应延迟" : "P99 Edge Latency",
                val: telemetry.p99,
                sub: "35 POPs",
              },
              {
                label: isZh ? "5xx 错误率" : "5xx Error Rate",
                val: telemetry.errRate,
                sub: "SLA 99.99%",
              },
            ].map((k) => (
              <div key={k.label} className="space-y-1 p-4">
                <div className="text-[11px] font-medium text-[var(--gst-gray-700)]">{k.label}</div>
                <div className="gst-tabular flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-semibold tracking-[-0.04em]">{k.val}</span>
                  <span
                    style={{ fontFamily: "var(--gst-font-mono)" }}
                    className="text-[11px] text-[var(--gst-green-ink)]"
                  >
                    {k.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Compact Sparkline Bar Strip */}
          <div
            style={{ borderColor: "var(--gst-guide-color)" }}
            className="flex items-end gap-1.5 border-t px-4 py-3"
          >
            <div className="mr-2 hidden items-center gap-1.5 text-[11px] text-[var(--gst-gray-700)] sm:flex">
              <GeistIcon icon={Activity} size="xs" />
              <span style={{ fontFamily: "var(--gst-font-mono)" }}>REQ/S</span>
            </div>
            <div className="grid h-10 flex-1 grid-cols-12 items-end gap-1">
              {telemetry.bars.map((h, i) => (
                <div
                  key={`${windowRange}-${i}`}
                  style={{
                    height: `${h}%`,
                    backgroundColor:
                      i === telemetry.bars.length - 1 ? "var(--gst-blue)" : "var(--gst-gray-400)",
                  }}
                  className="gst-btn-snap w-full rounded-[2px]"
                />
              ))}
            </div>
          </div>
        </GeistCrosshairFrame>

        {/* Deployments List + Live Build Logs Split */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Branch Deployments */}
          <div className="min-w-0 space-y-3 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="relative min-w-[160px] flex-1 sm:max-w-[240px]">
                <Search
                  size={13}
                  className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--gst-gray-700)]"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={isZh ? "筛选分支或提交 SHA…" : "Filter branch or commit…"}
                  style={{
                    backgroundColor: "var(--gst-bg-100)",
                    boxShadow: "var(--gst-shadow-ring)",
                    color: "var(--gst-gray-1000)",
                  }}
                  className="gst-focus h-8 w-full rounded-[6px] pr-2.5 pl-8 text-xs outline-none focus:ring-1 focus:ring-[var(--gst-blue)]"
                />
              </div>
              <GeistSegmentedControl
                value={statusFilter}
                onChange={setStatusFilter}
                options={[
                  { value: "all", label: isZh ? "全部" : "All" },
                  { value: "ready", label: "Ready" },
                  { value: "building", label: isZh ? "构建" : "Building" },
                  { value: "error", label: "Error" },
                ]}
              />
            </div>

            <div className="gst-hairline-card divide-y divide-[var(--gst-guide-color)] overflow-hidden rounded-[8px]">
              {visibleDeps.map((dep) => {
                const active = dep.id === selectedDep.id;
                return (
                  <button
                    key={dep.id}
                    type="button"
                    onClick={() => setSelectedId(dep.id)}
                    style={{
                      backgroundColor: active ? "var(--gst-gray-100)" : "transparent",
                    }}
                    className="gst-btn-snap flex w-full cursor-pointer flex-col gap-2 px-4 py-3.5 text-left hover:bg-[var(--gst-gray-100)] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <GeistStatusPill tone={dep.status} pulse={dep.status === "building"}>
                          {statusText(dep.status)}
                        </GeistStatusPill>
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--gst-gray-1000)]">
                          <GitBranch size={12} className="text-[var(--gst-gray-700)]" />
                          {dep.branch}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--gst-gray-700)]">
                          <GitCommit size={12} />
                          {dep.sha}
                        </span>
                      </div>
                      <div className="truncate text-xs text-[var(--gst-gray-900)]">
                        {dep.message[locale]}
                      </div>
                    </div>
                    <div className="gst-tabular flex shrink-0 items-center gap-3 text-[11px] text-[var(--gst-gray-700)] sm:flex-col sm:items-end sm:gap-0.5">
                      <span className="font-mono text-[var(--gst-gray-900)]">{dep.duration}</span>
                      <span>{dep.age[locale]}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Build Log Inspector */}
          <div className="min-w-0 lg:col-span-5">
            <div className="gst-hairline-card flex h-full flex-col overflow-hidden rounded-[8px]">
              <div
                style={{ borderColor: "var(--gst-guide-color)" }}
                className="flex items-center justify-between gap-2 border-b px-4 py-3"
              >
                <div className="flex min-w-0 items-center gap-2 text-xs font-medium">
                  <GeistIcon icon={Terminal} size="xs" />
                  <span style={{ fontFamily: "var(--gst-font-mono)" }} className="truncate">
                    {selectedDep.id} · {selectedDep.branch}
                  </span>
                </div>
                <GeistButton
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedId(selectedDep.id)}
                >
                  <RefreshCw size={12} />
                </GeistButton>
              </div>
              <div
                style={{
                  backgroundColor: "var(--gst-bg-200)",
                  fontFamily: "var(--gst-font-mono)",
                }}
                className="gst-panel-in flex-1 space-y-1.5 overflow-x-auto p-4 text-[11px] leading-relaxed"
              >
                {selectedDep.logs.map((line, idx) => (
                  <div
                    key={`${selectedDep.id}-${idx}`}
                    className={
                      line.includes("ERROR") || line.includes("failed")
                        ? "text-[var(--gst-red-ink)]"
                        : line.includes("ready") || line.includes("live")
                          ? "text-[var(--gst-green-ink)]"
                          : "text-[var(--gst-gray-900)]"
                    }
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Domains & SSL Table */}
        <div className="gst-hairline-card overflow-hidden rounded-[8px]">
          <div
            style={{ borderColor: "var(--gst-guide-color)" }}
            className="flex items-center justify-between border-b px-4 py-3"
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <GeistIcon icon={Globe} size="xs" />
              <span>{isZh ? "绑定域名与自动 TLS 证书" : "Assigned Domains & Edge TLS"}</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] text-[var(--gst-green-ink)]">
              <ShieldCheck size={12} />
              Anycast DNS
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] border-collapse text-left text-xs">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--gst-bg-200)",
                    borderColor: "var(--gst-guide-color)",
                    color: "var(--gst-gray-700)",
                  }}
                  className="border-b text-[11px] font-medium"
                >
                  <th className="px-4 py-2">{isZh ? "域名" : "Domain"}</th>
                  <th className="px-3 py-2">{isZh ? "路由分支" : "Git Target"}</th>
                  <th className="px-3 py-2">{isZh ? "证书状态" : "SSL"}</th>
                  <th className="px-4 py-2 text-right">{isZh ? "状态" : "Status"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--gst-guide-color)]">
                {DOMAINS.map((dom) => (
                  <tr key={dom.host}>
                    <td
                      style={{ fontFamily: "var(--gst-font-mono)" }}
                      className="px-4 py-2.5 font-medium text-[var(--gst-gray-1000)]"
                    >
                      {dom.host}
                    </td>
                    <td className="px-3 py-2.5 text-[var(--gst-gray-900)]">{dom.target}</td>
                    <td
                      style={{ fontFamily: "var(--gst-font-mono)" }}
                      className="px-3 py-2.5 text-[11px] text-[var(--gst-gray-700)]"
                    >
                      {dom.ssl}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <GeistStatusPill tone={dom.status} pulse={dom.status === "building"}>
                        {dom.status === "ready"
                          ? isZh
                            ? "DNS 已验证"
                            : "Valid"
                          : isZh
                            ? "续期中"
                            : "Issuing"}
                      </GeistStatusPill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
